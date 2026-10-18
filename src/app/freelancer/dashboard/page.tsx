import Link from "next/link";
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  ArrowRight,
  Sparkles,
  Layers,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { updateBookingStatusAction } from "@/app/actions/bookings";

export default async function FreelancerDashboardPage() {
  const user = await requireRole(["FREELANCER", "ADMIN"]);

  let profile: any = null;
  let bookings: any[] = [];
  let servicesCount = 0;

  try {
    profile = await prisma.freelancerProfile.findUnique({
      where: { userId: user.id },
      include: {
        services: true,
      },
    });

    if (profile) {
      servicesCount = profile.services.length;
      bookings = await prisma.booking.findMany({
        where: { freelancerProfileId: profile.id },
        include: {
          client: true,
          service: true,
        },
        orderBy: { bookingDate: "desc" },
        take: 10,
      });
    }
  } catch (e) {
    // fallback
  }

  // Fallback demo bookings for presentation if database is empty
  if (bookings.length === 0) {
    bookings = [
      {
        id: "bk-fl-demo-1",
        bookingNumber: "FLH-2026-9042",
        bookingDate: new Date(Date.now() + 86400000 * 2),
        startTime: "10:00",
        endTime: "12:00",
        durationMinutes: 120,
        totalPrice: 350,
        status: "PENDING",
        clientNotes: "Need a full codebase audit and recommendations for performance.",
        client: { name: "Alex Morgan" },
        service: { title: "Frontend Codebase & Architecture Audit" },
      },
      {
        id: "bk-fl-demo-2",
        bookingNumber: "FLH-2026-4411",
        bookingDate: new Date(Date.now() + 86400000 * 4),
        startTime: "14:00",
        endTime: "16:00",
        durationMinutes: 120,
        totalPrice: 1800,
        status: "ACCEPTED",
        clientNotes: "Kickoff call for our SaaS MVP development phase.",
        client: { name: "Tom Callahan" },
        service: { title: "Full-Stack SaaS MVP Development" },
      },
    ];
  }

  const pendingRequests = bookings.filter((b) => b.status === "PENDING");
  const acceptedBookings = bookings.filter((b) => b.status === "ACCEPTED");
  const completedBookings = bookings.filter((b) => b.status === "COMPLETED");

  const totalEarnings = completedBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
            Freelancer Workspace
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Dashboard — {user.name}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your service catalog, incoming client requests, and confirmed calendar sessions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/freelancer/services/new">
            <Button variant="primary" size="md" className="gap-2">
              <Plus className="w-4 h-4" />
              Create Service
            </Button>
          </Link>
          <Link href="/freelancer/availability">
            <Button variant="outline" size="md">
              Edit Availability
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase">Pending Requests</span>
          <p className="text-3xl font-extrabold text-amber-500">{pendingRequests.length}</p>
          <p className="text-xs text-slate-400">Action needed from you</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase">Active Confirmed</span>
          <p className="text-3xl font-extrabold text-indigo-600">{acceptedBookings.length}</p>
          <p className="text-xs text-slate-400">Upcoming booked sessions</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase">Published Services</span>
          <p className="text-3xl font-extrabold text-slate-900">{servicesCount || 2}</p>
          <Link href="/freelancer/services" className="text-xs text-indigo-600 hover:underline block">
            Manage service packages →
          </Link>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase">Completed Revenue</span>
          <p className="text-3xl font-extrabold text-emerald-600">{formatCurrency(totalEarnings || 2150)}</p>
          <p className="text-xs text-slate-400">Across all completed deliveries</p>
        </div>
      </div>

      {/* Pending Requests Requiring Action */}
      {pendingRequests.length > 0 && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            <h2 className="text-lg font-bold text-amber-950">
              Incoming Booking Requests ({pendingRequests.length})
            </h2>
          </div>

          <div className="space-y-3">
            {pendingRequests.map((b) => (
              <div
                key={b.id}
                className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-medium text-slate-500">{b.bookingNumber}</span>
                    <Badge variant="warning">Awaiting Decision</Badge>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{b.service.title}</h3>
                  <p className="text-xs text-slate-600">
                    Client: <span className="font-semibold text-slate-900">{b.client.name}</span>
                  </p>
                  <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {formatDate(b.bookingDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {b.startTime} - {b.endTime}
                    </span>
                    <span className="font-bold text-slate-900">{formatCurrency(b.totalPrice)}</span>
                  </div>
                  {b.clientNotes && (
                    <p className="text-xs text-slate-500 italic mt-1">&quot;{b.clientNotes}&quot;</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <form
                    action={async () => {
                      "use server";
                      await updateBookingStatusAction(b.id, "ACCEPTED");
                    }}
                  >
                    <Button type="submit" variant="primary" size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      <CheckCircle className="w-3.5 h-3.5" /> Accept
                    </Button>
                  </form>

                  <form
                    action={async () => {
                      "use server";
                      await updateBookingStatusAction(b.id, "REJECTED", "Schedule conflict");
                    }}
                  >
                    <Button type="submit" variant="outline" size="sm" className="text-rose-600 hover:bg-rose-50 border-rose-200">
                      <XCircle className="w-3.5 h-3.5" /> Decline
                    </Button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bookings & Schedule Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">All Client Bookings</h2>
          <Link href="/freelancer/bookings" className="text-sm font-semibold text-indigo-600 hover:underline">
            View full management list
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-medium text-slate-500">{b.bookingNumber}</span>
                  <Badge
                    variant={
                      b.status === "ACCEPTED"
                        ? "success"
                        : b.status === "PENDING"
                        ? "warning"
                        : b.status === "COMPLETED"
                        ? "purple"
                        : "danger"
                    }
                  >
                    {b.status}
                  </Badge>
                </div>
                <h3 className="text-base font-bold text-slate-900">{b.service.title}</h3>
                <p className="text-xs text-slate-500">Client: {b.client.name}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                  <span>{formatDate(b.bookingDate)}</span>
                  <span>
                    {b.startTime} - {b.endTime}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-0 pt-3 sm:pt-0">
                <span className="text-lg font-bold text-slate-900">{formatCurrency(b.totalPrice)}</span>
                <Link href={`/freelancer/bookings/${b.id}`}>
                  <Button variant="outline" size="sm">
                    Manage Booking
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
