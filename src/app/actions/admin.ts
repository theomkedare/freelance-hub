"use server";

import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateUserStatusAction(
  userId: string,
  newStatus: "ACTIVE" | "SUSPENDED",
  reason?: string
) {
  const admin = await requireRole(["ADMIN"]);

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return { error: "User not found" };
  }

  // Prevent suspending other admins
  if (user.role === "ADMIN") {
    return { error: "Cannot suspend administrative accounts" };
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { status: newStatus },
    }),
    prisma.auditLog.create({
      data: {
        adminId: admin.id,
        action: `USER_${newStatus}`,
        targetType: "USER",
        targetId: userId,
        details: reason || `User status changed to ${newStatus}`,
      },
    }),
  ]);

  revalidatePath("/admin/users");
  return { success: true };
}

export async function toggleServicePublicationAction(serviceId: string, isPublished: boolean) {
  const admin = await requireRole(["ADMIN"]);

  const service = await prisma.service.findUnique({
    where: { id: serviceId },
  });

  if (!service) {
    return { error: "Service not found" };
  }

  await prisma.$transaction([
    prisma.service.update({
      where: { id: serviceId },
      data: { isPublished },
    }),
    prisma.auditLog.create({
      data: {
        adminId: admin.id,
        action: isPublished ? "SERVICE_PUBLISHED" : "SERVICE_UNPUBLISHED",
        targetType: "SERVICE",
        targetId: serviceId,
        details: `Service publication toggled to ${isPublished}`,
      },
    }),
  ]);

  revalidatePath("/admin/services");
  return { success: true };
}
