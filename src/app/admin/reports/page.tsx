import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle, AlertTriangle, Shield } from "lucide-react";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { moderateReportAction } from "@/app/actions/reports";

export default async function AdminReportsPage() {
  await requireRole(["ADMIN"]);

  let reports: any[] = [];
  try {
    reports = await prisma.report.findMany({
      include: { reporter: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    // fallback
  }

  if (reports.length === 0) {
    reports = [
      {
        id: "rep-demo-1",
        targetType: "PROFILE",
        targetId: "fp-demo-elena",
        reason: "Suspected duplicate profile image from third-party stock repository.",
        status: "PENDING",
        createdAt: new Date(),
        reporter: { name: "Tom Callahan" },
      },
      {
        id: "rep-demo-2",
        targetType: "SERVICE",
        targetId: "svc-demo-1",
        reason: "Service description mentions off-platform payment methods.",
        status: "RESOLVED",
        adminNotes: "Contacted freelancer; service description updated to comply with Terms.",
        createdAt: new Date(Date.now() - 86400000 * 3),
        reporter: { name: "Sarah Lin" },
      },
    ];
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Admin Overview
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Content Moderation Queue
        </h1>
        <p className="text-sm text-slate-500">
          Review community reports regarding profiles, services, and client reviews.
        </p>
      </div>

      <div className="space-y-4">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-6"
          >
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    rep.status === "PENDING"
                      ? "warning"
                      : rep.status === "RESOLVED"
                      ? "success"
                      : "default"
                  }
                >
                  {rep.status}
                </Badge>
                <Badge variant="purple">{rep.targetType}</Badge>
                <span className="text-xs text-slate-400">
                  Filed on {formatDate(rep.createdAt)} by {rep.reporter.name}
                </span>
              </div>

              <div className="pt-1">
                <span className="text-xs font-semibold text-slate-500 uppercase">Reason</span>
                <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100 mt-1">
                  {rep.reason}
                </p>
              </div>

              {rep.adminNotes && (
                <div className="pt-1">
                  <span className="text-xs font-semibold text-emerald-700 uppercase">Resolution Notes</span>
                  <p className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-100 mt-1">
                    {rep.adminNotes}
                  </p>
                </div>
              )}
            </div>

            {rep.status === "PENDING" && (
              <div className="flex sm:flex-col items-center gap-2 flex-shrink-0">
                <form
                  action={async () => {
                    "use server";
                    await moderateReportAction(rep.id, "RESOLVED", "Reviewed and resolved by administrator.");
                  }}
                >
                  <Button type="submit" variant="primary" size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Resolve
                  </Button>
                </form>

                <form
                  action={async () => {
                    "use server";
                    await moderateReportAction(rep.id, "DISMISSED", "Dismissed after investigation.");
                  }}
                >
                  <Button type="submit" variant="outline" size="sm" className="w-full text-slate-600 gap-1.5">
                    <XCircle className="w-4 h-4" /> Dismiss
                  </Button>
                </form>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
