"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireAuth } from "@/lib/auth";
import { bookingSchema } from "@/lib/validation";
import { generateBookingNumber } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function createBookingAction(formData: FormData) {
  const user = await requireAuth();

  const serviceId = formData.get("serviceId") as string;
  const freelancerProfileId = formData.get("freelancerProfileId") as string;
  const bookingDateStr = formData.get("bookingDate") as string;
  const startTime = formData.get("startTime") as string;
  const clientNotes = (formData.get("clientNotes") as string) || "";

  // 1. Fetch Service to verify price, duration, and owner
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    include: { freelancerProfile: true },
  });

  if (!service || !service.isPublished) {
    return { error: "Selected service is no longer available" };
  }

  // 2. Validate booking inputs
  const validation = bookingSchema.safeParse({
    serviceId,
    freelancerProfileId,
    bookingDate: bookingDateStr,
    startTime,
    durationMinutes: service.durationMinutes,
    clientNotes,
  });

  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  // 3. Prevent self-booking (freelancer cannot book their own service)
  if (service.freelancerProfile.userId === user.id) {
    return { error: "You cannot book your own service" };
  }

  const bookingDate = new Date(bookingDateStr);

  // 4. Calculate end time based on duration
  const [startHour, startMin] = startTime.split(":").map(Number);
  const totalMinutes = startHour * 60 + startMin + service.durationMinutes;
  const endHour = Math.floor(totalMinutes / 60) % 24;
  const endMin = totalMinutes % 60;
  const endTime = `${String(endHour).padStart(2, "0")}:${String(endMin).padStart(2, "0")}`;

  // 5. Concurrency check: Ensure no overlapping accepted bookings
  const overlapping = await prisma.booking.findFirst({
    where: {
      freelancerProfileId,
      bookingDate: {
        gte: new Date(bookingDate.setHours(0, 0, 0, 0)),
        lte: new Date(bookingDate.setHours(23, 59, 59, 999)),
      },
      status: "ACCEPTED",
      OR: [
        {
          startTime: { lte: startTime },
          endTime: { gt: startTime },
        },
        {
          startTime: { lt: endTime },
          endTime: { gte: endTime },
        },
      ],
    },
  });

  if (overlapping) {
    return { error: "This time slot has already been booked by another client" };
  }

  // 6. Create booking with status PENDING
  const booking = await prisma.booking.create({
    data: {
      bookingNumber: generateBookingNumber(),
      clientId: user.id,
      freelancerProfileId,
      serviceId,
      bookingDate: new Date(bookingDateStr),
      startTime,
      endTime,
      durationMinutes: service.durationMinutes,
      totalPrice: service.price,
      status: "PENDING",
      clientNotes,
    },
  });

  // 7. Create notification for Freelancer
  await prisma.notification.create({
    data: {
      userId: service.freelancerProfile.userId,
      title: "New Booking Request",
      message: `${user.name} submitted a booking request for "${service.title}" on ${bookingDateStr} at ${startTime}.`,
      link: `/freelancer/bookings/${booking.id}`,
      type: "BOOKING_REQUEST",
    },
  });

  revalidatePath("/client/bookings");
  revalidatePath("/freelancer/bookings");

  return { success: true, bookingId: booking.id };
}

export async function updateBookingStatusAction(
  bookingId: string,
  newStatus: "ACCEPTED" | "REJECTED" | "COMPLETED",
  reason?: string
) {
  const user = await requireAuth();

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      freelancerProfile: true,
      service: true,
      client: true,
    },
  });

  if (!booking) {
    return { error: "Booking not found" };
  }

  // Authorization check: Only assigned freelancer or admin can change to ACCEPTED, REJECTED, COMPLETED
  const isFreelancer = booking.freelancerProfile.userId === user.id;
  const isAdmin = user.role === "ADMIN";

  if (!isFreelancer && !isAdmin) {
    return { error: "Unauthorized to update this booking" };
  }

  // Lifecycle check
  if (booking.status !== "PENDING" && (newStatus === "ACCEPTED" || newStatus === "REJECTED")) {
    return { error: `Cannot change booking from ${booking.status} to ${newStatus}` };
  }

  if (newStatus === "COMPLETED" && booking.status !== "ACCEPTED") {
    return { error: "Only accepted bookings can be marked as completed" };
  }

  const updated = await prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: newStatus,
      cancellationReason: reason || null,
    },
  });

  // Dispatch notification to Client
  await prisma.notification.create({
    data: {
      userId: booking.clientId,
      title: `Booking ${newStatus.toLowerCase()}`,
      message: `Your booking for "${booking.service.title}" on ${new Date(booking.bookingDate).toLocaleDateString()} was ${newStatus.toLowerCase()}${reason ? `: ${reason}` : "."}`,
      link: `/client/bookings/${booking.id}`,
      type: `BOOKING_${newStatus}`,
    },
  });

  revalidatePath(`/freelancer/bookings/${bookingId}`);
  revalidatePath(`/client/bookings/${bookingId}`);
  revalidatePath("/freelancer/bookings");
  revalidatePath("/client/bookings");

  return { success: true };
}

export async function cancelBookingAction(bookingId: string, reason: string) {
  const user = await requireAuth();

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      freelancerProfile: true,
      service: true,
    },
  });

  if (!booking) {
    return { error: "Booking not found" };
  }

  const isClient = booking.clientId === user.id;
  const isFreelancer = booking.freelancerProfile.userId === user.id;
  const isAdmin = user.role === "ADMIN";

  if (!isClient && !isFreelancer && !isAdmin) {
    return { error: "Unauthorized to cancel this booking" };
  }

  if (booking.status === "COMPLETED" || booking.status === "CANCELLED" || booking.status === "REJECTED") {
    return { error: `Booking cannot be cancelled because it is already ${booking.status}` };
  }

  await prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: "CANCELLED",
      cancellationReason: reason,
      cancelledBy: isClient ? "CLIENT" : isFreelancer ? "FREELANCER" : "ADMIN",
    },
  });

  // Notify counterparty
  const recipientUserId = isClient ? booking.freelancerProfile.userId : booking.clientId;
  await prisma.notification.create({
    data: {
      userId: recipientUserId,
      title: "Booking Cancelled",
      message: `Booking for "${booking.service.title}" was cancelled by ${user.name}: "${reason}"`,
      link: isClient ? `/freelancer/bookings/${booking.id}` : `/client/bookings/${booking.id}`,
      type: "BOOKING_CANCELLED",
    },
  });

  revalidatePath(`/client/bookings/${bookingId}`);
  revalidatePath(`/freelancer/bookings/${bookingId}`);

  return { success: true };
}
