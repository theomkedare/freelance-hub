"use server";

import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { reviewSchema } from "@/lib/validation";
import { revalidatePath } from "next/cache";

export async function submitReviewAction(formData: FormData) {
  const user = await requireAuth();

  const bookingId = formData.get("bookingId") as string;
  const rating = Number(formData.get("rating"));
  const comment = formData.get("comment") as string;

  // 1. Fetch booking to verify eligibility
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      review: true,
      service: true,
      freelancerProfile: true,
    },
  });

  if (!booking) {
    return { error: "Booking not found" };
  }

  // 2. Ownership & eligibility
  if (booking.clientId !== user.id) {
    return { error: "Only the client who booked this service can submit a review" };
  }

  if (booking.status !== "COMPLETED") {
    return { error: "You can only review completed bookings" };
  }

  if (booking.review) {
    return { error: "A review has already been submitted for this booking" };
  }

  const validation = reviewSchema.safeParse({
    bookingId,
    freelancerProfileId: booking.freelancerProfileId,
    rating,
    comment,
  });

  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  // 3. Create review & update aggregate rating
  await prisma.$transaction(async (tx) => {
    await tx.review.create({
      data: {
        bookingId,
        clientId: user.id,
        freelancerProfileId: booking.freelancerProfileId,
        rating,
        comment,
      },
    });

    const aggregate = await tx.review.aggregate({
      where: { freelancerProfileId: booking.freelancerProfileId },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await tx.freelancerProfile.update({
      where: { id: booking.freelancerProfileId },
      data: {
        ratingAverage: aggregate._avg.rating || 0,
        ratingCount: aggregate._count.rating || 0,
      },
    });

    await tx.notification.create({
      data: {
        userId: booking.freelancerProfile.userId,
        title: "New Review Received",
        message: `${user.name} rated your service ${rating}/5 stars: "${comment.slice(0, 80)}..."`,
        link: `/freelancers/${booking.freelancerProfile.slug}`,
        type: "REVIEW_RECEIVED",
      },
    });
  });

  revalidatePath(`/client/bookings/${bookingId}`);
  revalidatePath(`/freelancers/${booking.freelancerProfile.slug}`);

  return { success: true };
}
