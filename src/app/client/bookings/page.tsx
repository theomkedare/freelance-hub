import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatCurrency } from "@/lib/utils";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";

export default async function ClientBookingsPage() {
  const user = await requireRole(["CLIENT", "ADMIN"]);

  let bookings: any[] = [];
  try {
    bookings = await prisma.booking.findMany({
      where: { clientId: user.id },
      include: {
        service: true,
        freelancerProfile: { include: { user: true } },
      },
      orderBy: { bookingDate: "desc" },
    });
  } catch (e) {
    // fallback
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-6">
        <div>
          <Link
            href="/client/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            My Booking History
          </h1>
          <p className="text-sm text-slate-500">
            All your requested, active, completed, and cancelled reservations.
          </p>
        </div>
      </div>

      {bookings.length > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
          {bookings.map((b) => (
            <div key={b.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                <h3 className="font-bold text-slate-900 text-base">{b.service.title}</h3>
                <p className="text-xs text-slate-500">
                  Freelancer: {b.freelancerProfile.user.name}
                </p>
                <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {formatDate(b.bookingDate)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {b.startTime} - {b.endTime}
                  </span>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 border-t sm:border-0 pt-3 sm:pt-0">
                <span className="text-base font-bold text-slate-900">{formatCurrency(b.totalPrice)}</span>
                <Link href={`/client/bookings/${b.id}`}>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center space-y-3">
          <p className="text-slate-500 text-sm">You haven&apos;t booked any services yet.</p>
          <Link href="/freelancers">
            <Button variant="primary" size="sm">
              Discover Freelancers
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
