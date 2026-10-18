"use server";

import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { serviceSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function createServiceAction(formData: FormData) {
  const user = await requireRole(["FREELANCER", "ADMIN"]);

  const title = formData.get("title") as string;
  const categoryId = formData.get("categoryId") as string;
  const description = formData.get("description") as string;
  const price = Number(formData.get("price"));
  const durationMinutes = Number(formData.get("durationMinutes"));
  const deliveryDays = Number(formData.get("deliveryDays"));

  const validation = serviceSchema.safeParse({
    title,
    categoryId,
    description,
    price,
    durationMinutes,
    deliveryDays,
  });

  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  // Get freelancer profile
  const profile = await prisma.freelancerProfile.findUnique({
    where: { userId: user.id },
  });

  if (!profile) {
    return { error: "Freelancer profile not found. Complete your onboarding first." };
  }

  const slug = `${slugify(title)}-${Math.floor(1000 + Math.random() * 9000)}`;

  const service = await prisma.service.create({
    data: {
      freelancerProfileId: profile.id,
      categoryId,
      title,
      slug,
      description,
      price,
      durationMinutes,
      deliveryDays,
      isPublished: true,
    },
  });

  // Mark freelancer profile published if at least one service exists
  await prisma.freelancerProfile.update({
    where: { id: profile.id },
    data: { isPublished: true },
  });

  revalidatePath("/freelancer/services");
  revalidatePath("/freelancers");

  return { success: true, serviceId: service.id };
}

export async function updateServiceAction(id: string, formData: FormData) {
  const user = await requireRole(["FREELANCER", "ADMIN"]);

  const title = formData.get("title") as string;
  const categoryId = formData.get("categoryId") as string;
  const description = formData.get("description") as string;
  const price = Number(formData.get("price"));
  const durationMinutes = Number(formData.get("durationMinutes"));
  const deliveryDays = Number(formData.get("deliveryDays"));
  const isPublished = formData.get("isPublished") === "true";

  const validation = serviceSchema.safeParse({
    title,
    categoryId,
    description,
    price,
    durationMinutes,
    deliveryDays,
    isPublished,
  });

  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  const existing = await prisma.service.findUnique({
    where: { id },
    include: { freelancerProfile: true },
  });

  if (!existing) {
    return { error: "Service not found" };
  }

  if (existing.freelancerProfile.userId !== user.id && user.role !== "ADMIN") {
    return { error: "Unauthorized to modify this service" };
  }

  await prisma.service.update({
    where: { id },
    data: {
      title,
      categoryId,
      description,
      price,
      durationMinutes,
      deliveryDays,
      isPublished,
    },
  });

  revalidatePath("/freelancer/services");
  revalidatePath(`/services/${existing.slug}`);

  return { success: true };
}

export async function deleteServiceAction(id: string) {
  const user = await requireRole(["FREELANCER", "ADMIN"]);

  const existing = await prisma.service.findUnique({
    where: { id },
    include: { freelancerProfile: true },
  });

  if (!existing) {
    return { error: "Service not found" };
  }

  if (existing.freelancerProfile.userId !== user.id && user.role !== "ADMIN") {
    return { error: "Unauthorized to delete this service" };
  }

  await prisma.service.delete({
    where: { id },
  });

  revalidatePath("/freelancer/services");
  return { success: true };
}
