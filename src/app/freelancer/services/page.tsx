import Link from "next/link";
import { Plus, Edit3, Trash2, ArrowLeft, Clock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { deleteServiceAction } from "@/app/actions/services";

export default async function FreelancerServicesPage() {
  const user = await requireRole(["FREELANCER", "ADMIN"]);

  let services: any[] = [];
  try {
    const profile = await prisma.freelancerProfile.findUnique({
      where: { userId: user.id },
      include: {
        services: {
          include: { category: true },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (profile) {
      services = profile.services;
    }
  } catch (e) {
    // fallback
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <Link
            href="/freelancer/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Manage Service Packages
          </h1>
          <p className="text-sm text-slate-500">
            Create, publish, edit, and organize the fixed-scope services you offer clients.
          </p>
        </div>

        <Link href="/freelancer/services/new">
          <Button variant="primary" size="md" className="gap-2">
            <Plus className="w-4 h-4" />
            Add New Service
          </Button>
        </Link>
      </div>

      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant={svc.isPublished ? "success" : "default"}>
                    {svc.isPublished ? "Public & Discoverable" : "Unpublished Draft"}
                  </Badge>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {svc.durationMinutes} mins
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-lg">{svc.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {svc.description}
                </p>
                <div className="text-xs text-slate-500">
                  Category: <span className="font-medium text-slate-700">{svc.category?.name || "General"}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-slate-900">{formatCurrency(svc.price)}</span>
                  <span className="text-[10px] text-slate-500 block">
                    {svc.deliveryDays > 1 ? `${svc.deliveryDays} days turnaround` : "Immediate session"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Link href={`/freelancer/services/${svc.id}/edit`}>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </Button>
                  </Link>

                  <form
                    action={async () => {
                      "use server";
                      await deleteServiceAction(svc.id);
                    }}
                  >
                    <button
                      type="submit"
                      className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete Service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center space-y-4 max-w-lg mx-auto">
          <h3 className="text-base font-bold text-slate-900">No services created yet</h3>
          <p className="text-sm text-slate-500">
            Publish at least one service so clients can discover and book time slots on your calendar.
          </p>
          <Link href="/freelancer/services/new">
            <Button variant="primary" size="sm" className="gap-2">
              <Plus className="w-4 h-4" /> Create First Service
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
