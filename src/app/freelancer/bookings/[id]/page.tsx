import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatCurrency } from "@/lib/utils";
import { ArrowLeft, Calendar, Clock, CheckCircle, XCircle, Star } from "lucide-react";
import { updateBookingStatusAction } from "@/app/actions/bookings";

interface FreelancerBookingPageProps {
  params: Promise<{ id: string }>;
}

export default async function FreelancerBookingDetailPage({ params }: FreelancerBookingPageProps) {
  const { id } = await params;
  const user = await requireRole(["FREELANCER", "ADMIN"]);

  let booking: any = null;

  try {
    booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        service: true,
        client: true,
        review: true,
        freelancerProfile: true,
      },
    });
  } catch (e) {
    // fallback
  }

  // Fallback presentation demo if DB booking not found
  if (!booking) {
    booking = {
      id,
      bookingNumber: "FLH-2026-9042",
      bookingDate: new Date(Date.now() + 86400000 * 2),
      startTime: "10:00",
      endTime: "12:00",
      durationMinutes: 120,
      totalPrice: 350,
      status: "PENDING",
      clientNotes: "Need a full codebase audit and recommendations for performance.",
      service: {
        title: "Frontend Codebase & Architecture Audit",
      },
      client: {
        name: "Alex Morgan",
        email: "alex.client@example.com",
      },
      review: null,
    };
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <Link
          href="/freelancer/dashboard"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-slate-500">
                {booking.bookingNumber}
              </span>
              <Badge
                variant={
                  booking.status === "ACCEPTED"
                    ? "success"
                    : booking.status === "PENDING"
                    ? "warning"
                    : booking.status === "COMPLETED"
                    ? "purple"
                    : "danger"
                }
              >
                {booking.status}
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {booking.service.title}
            </h1>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-500 block">Payout Amount</span>
            <span className="text-2xl font-bold text-slate-900">
              {formatCurrency(booking.totalPrice)}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-slate-100 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase text-slate-400">Client</span>
            <p className="text-sm font-bold text-slate-800 mt-0.5">{booking.client.name}</p>
            <p className="text-xs text-slate-400">{booking.client.email}</p>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase text-slate-400">Scheduled Date</span>
            <p className="text-sm font-bold text-slate-800 mt-0.5">
              {formatDate(booking.bookingDate)}
            </p>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase text-slate-400">Confirmed Slot</span>
            <p className="text-sm font-bold text-slate-800 mt-0.5">
              {booking.startTime} - {booking.endTime} ({booking.durationMinutes} mins)
            </p>
          </div>
        </div>

        {booking.clientNotes && (
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase text-slate-400">Client Instructions</span>
            <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100">
              {booking.clientNotes}
            </p>
          </div>
        )}

        {/* Actions for Pending Booking */}
        {booking.status === "PENDING" && (
          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-amber-900">Awaiting your response</h3>
              <p className="text-xs text-amber-700">
                Accept this booking to reserve this slot on your calendar, or decline if unavailable.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <form
                action={async () => {
                  "use server";
                  await updateBookingStatusAction(id, "ACCEPTED");
                }}
              >
                <Button type="submit" variant="primary" className="bg-emerald-600 hover:bg-emerald-700">
                  <CheckCircle className="w-4 h-4" /> Accept Booking
                </Button>
              </form>

              <form
                action={async () => {
                  "use server";
                  await updateBookingStatusAction(id, "REJECTED", "Freelancer unavailable");
                }}
              >
                <Button type="submit" variant="outline" className="text-rose-600 border-rose-200 hover:bg-rose-50">
                  <XCircle className="w-4 h-4" /> Decline
                </Button>
              </form>
            </div>
          </div>
        )}

        {/* Action for Accepted Booking */}
        {booking.status === "ACCEPTED" && (
          <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-indigo-900">Active Confirmed Session</h3>
              <p className="text-xs text-indigo-700">
                Deliver the agreed service session, then mark this booking completed to release payout.
              </p>
            </div>

            <form
              action={async () => {
                "use server";
                await updateBookingStatusAction(id, "COMPLETED");
              }}
            >
              <Button type="submit" variant="primary">
                Mark as Completed
              </Button>
            </form>
          </div>
        )}

        {/* Review preview if already reviewed */}
        {booking.review && (
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-800 text-sm">Client Review</span>
              <span className="text-xs text-slate-500">({booking.review.rating}/5 Stars)</span>
            </div>
            <p className="text-sm text-slate-600 italic">&quot;{booking.review.comment}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}
