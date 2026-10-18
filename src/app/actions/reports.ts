"use server";

import { prisma } from "@/lib/prisma";
import { requireAuth, requireRole } from "@/lib/auth";
import { reportSchema } from "@/lib/validation";
import { revalidatePath } from "next/cache";

export async function submitReportAction(formData: FormData) {
  const user = await requireAuth();

  const targetType = formData.get("targetType") as any;
  const targetId = formData.get("targetId") as string;
  const reason = formData.get("reason") as string;

  const validation = reportSchema.safeParse({ targetType, targetId, reason });
  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  await prisma.report.create({
    data: {
      reporterId: user.id,
      targetType,
      targetId,
      reason,
      status: "PENDING",
    },
  });

  return { success: true };
}

export async function moderateReportAction(
  reportId: string,
  newStatus: "INVESTIGATING" | "RESOLVED" | "DISMISSED",
  adminNotes?: string
) {
  const admin = await requireRole(["ADMIN"]);

  const report = await prisma.report.findUnique({
    where: { id: reportId },
  });

  if (!report) {
    return { error: "Report not found" };
  }

  await prisma.$transaction([
    prisma.report.update({
      where: { id: reportId },
      data: {
        status: newStatus,
        adminNotes: adminNotes || null,
      },
    }),
    prisma.auditLog.create({
      data: {
        adminId: admin.id,
        action: `REPORT_${newStatus}`,
        targetType: report.targetType,
        targetId: report.targetId,
        details: adminNotes || `Report marked as ${newStatus}`,
      },
    }),
  ]);

  revalidatePath("/admin/reports");
  return { success: true };
}
