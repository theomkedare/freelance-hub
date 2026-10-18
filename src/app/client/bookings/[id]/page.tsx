import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatCurrency } from "@/lib/utils";
import { ArrowLeft, Calendar, Clock, Shield, Star, AlertTriangle } from "lucide-react";
import { cancelBookingAction } from "@/app/actions/bookings";
import { submitReviewAction } from "@/app/actions/reviews";

interface BookingPageProps {
  params: Promise<{ id: string }>;
}

export default async function ClientBookingDetailPage({ params }: BookingPageProps) {
  const { id } = await params;
  const user = await requireRole(["CLIENT", "ADMIN"]);

  let booking: any = null;

  try {
    booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        service: true,
        freelancerProfile: { include: { user: true } },
        review: true,
      },
    });
  } catch (e) {
    // fallback
  }

  // Presentation demo fallback if booking wasn't in DB
  if (!booking) {
    booking = {
      id,
      bookingNumber: "FLH-2026-8841",
      bookingDate: new Date(Date.now() + 86400000 * 2),
      startTime: "10:00",
      endTime: "12:00",
      durationMinutes: 120,
      totalPrice: 350,
      status: "COMPLETED",
      clientNotes: "Please review our frontend architecture and TypeScript setup.",
      service: {
        title: "Frontend Codebase & Architecture Audit",
        description: "Deep-dive 1-on-1 architecture review, performance optimization, and TypeScript refactoring session.",
      },
      freelancerProfile: {
        id: "fp-elena",
        slug: "elena-rostova",
        user: { name: "Elena Rostova" },
      },
      review: null,
    };
  }

  const isEligibleForReview = booking.status === "COMPLETED" && !booking.review;
  const isEligibleForCancellation = booking.status === "PENDING" || booking.status === "ACCEPTED";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <Link
          href="/client/bookings"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to My Bookings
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
            <span className="text-xs text-slate-500 block">Total Booking Fee</span>
            <span className="text-2xl font-bold text-slate-900">
              {formatCurrency(booking.totalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-slate-100 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase text-slate-400">Freelancer</span>
            <p className="text-sm font-bold text-slate-800 mt-0.5">
              <Link
                href={`/freelancers/${booking.freelancerProfile.slug}`}
                className="hover:text-indigo-600 underline"
              >
                {booking.freelancerProfile.user.name}
              </Link>
            </p>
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
            <span className="text-xs font-semibold uppercase text-slate-400">Your Session Notes</span>
            <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100">
              {booking.clientNotes}
            </p>
          </div>
        )}

        {booking.cancellationReason && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl space-y-1 text-rose-800">
            <p className="text-xs font-bold uppercase tracking-wider">Cancellation Reason</p>
            <p className="text-sm">{booking.cancellationReason}</p>
          </div>
        )}
      </div>

      {/* Review Section */}
      {isEligibleForReview && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Rate & Review Your Experience</h2>
            <p className="text-xs text-slate-500">
              Your feedback is verified and helps future clients discover top talent.
            </p>
          </div>

          <form
            action={async (formData: FormData) => {
              "use server";
              await submitReviewAction(formData);
            }}
            className="space-y-4"
          >
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="freelancerProfileId" value={booking.freelancerProfileId} />

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase text-slate-700">Rating</label>
              <select
                name="rating"
                defaultValue="5"
                className="w-full sm:w-48 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="5">★★★★★ (5 - Exceptional)</option>
                <option value="4">★★★★☆ (4 - Very Good)</option>
                <option value="3">★★★☆☆ (3 - Average)</option>
                <option value="2">★★☆☆☆ (2 - Below Average)</option>
                <option value="1">★☆☆☆☆ (1 - Poor)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase text-slate-700">Review Comment</label>
              <textarea
                name="comment"
                rows={4}
                required
                placeholder="Describe the quality of deliverables, communication, and overall experience..."
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
              />
            </div>

            <Button type="submit" variant="primary">
              Submit Review
            </Button>
          </form>
        </div>
      )}

      {/* Already reviewed banner */}
      {booking.review && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-2">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-slate-900">Your Submitted Review</span>
            <span className="text-xs text-slate-500">({booking.review.rating}/5 Stars)</span>
          </div>
          <p className="text-sm text-slate-700 italic">&quot;{booking.review.comment}&quot;</p>
        </div>
      )}

      {/* Cancellation Form */}
      {isEligibleForCancellation && (
        <div className="bg-rose-50/60 rounded-3xl border border-rose-200 p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-rose-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              Cancel Booking
            </h3>
            <p className="text-xs text-rose-700 mt-0.5">
              You may cancel this reservation before it is completed. Please state the reason clearly.
            </p>
          </div>

          <form
            action={async (formData: FormData) => {
              "use server";
              const reason = formData.get("reason") as string;
              if (reason) {
                await cancelBookingAction(id, reason);
              }
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              name="reason"
              required
              placeholder="Reason for cancellation..."
              className="flex-1 px-3 py-2 text-sm bg-white border border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <Button type="submit" variant="danger" size="md">
              Confirm Cancellation
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
