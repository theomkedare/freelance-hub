import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Clock,
  Calendar,
  CheckCircle2,
  Shield,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { INITIAL_FREELANCERS } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { getCurrentUser } from "@/lib/auth";
import { createBookingAction } from "@/app/actions/bookings";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const user = await getCurrentUser();

  let service: any = null;

  try {
    const dbService = await prisma.service.findUnique({
      where: { slug },
      include: {
        category: true,
        freelancerProfile: {
          include: { user: true },
        },
      },
    });

    if (dbService) {
      service = {
        id: dbService.id,
        title: dbService.title,
        slug: dbService.slug,
        description: dbService.description,
        price: dbService.price,
        durationMinutes: dbService.durationMinutes,
        deliveryDays: dbService.deliveryDays,
        categoryName: dbService.category.name,
        freelancerProfileId: dbService.freelancerProfileId,
        freelancer: {
          name: dbService.freelancerProfile.user.name,
          title: dbService.freelancerProfile.title,
          slug: dbService.freelancerProfile.slug,
          avatarUrl: dbService.freelancerProfile.user.avatarUrl,
          ratingAverage: dbService.freelancerProfile.ratingAverage,
          ratingCount: dbService.freelancerProfile.ratingCount,
          userId: dbService.freelancerProfile.userId,
        },
      };
    }
  } catch (e) {
    // Database fallback
  }

  // Fallback to mock data
  if (!service) {
    for (const f of INITIAL_FREELANCERS) {
      const match = f.services.find((s) => s.slug === slug);
      if (match) {
        service = {
          id: `svc-${match.slug}`,
          title: match.title,
          slug: match.slug,
          description: match.description,
          price: match.price,
          durationMinutes: match.durationMinutes,
          deliveryDays: match.deliveryDays,
          categoryName: "Professional Services",
          freelancerProfileId: `fp-${f.slug}`,
          freelancer: {
            name: f.name,
            title: f.title,
            slug: f.slug,
            avatarUrl: f.avatarUrl,
            ratingAverage: f.ratingAverage,
            ratingCount: f.ratingCount,
            userId: `usr-${f.slug}`,
          },
        };
        break;
      }
    }
  }

  if (!service) {
    notFound();
  }

  // Tomorrow's date formatted as YYYY-MM-DD for default date picker
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split("T")[0];

  const isOwner = user?.id === service.freelancer.userId;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back button */}
      <Link
        href={`/freelancers/${service.freelancer.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {service.freelancer.name}&apos;s profile
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Service Presentation */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Badge variant="purple">{service.categoryName}</Badge>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {service.durationMinutes} minutes session
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {service.title}
            </h1>

            <div className="pt-4 border-t border-slate-100">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">
                Service Scope & Deliverables
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {service.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-xs text-slate-500 block">Session Duration</span>
                <span className="text-sm font-bold text-slate-800">{service.durationMinutes} Minutes</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-xs text-slate-500 block">Delivery Turnaround</span>
                <span className="text-sm font-bold text-slate-800">
                  {service.deliveryDays > 1 ? `${service.deliveryDays} Days` : "Immediate / Same Day"}
                </span>
              </div>
            </div>
          </div>

          {/* Freelancer Mini Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center gap-4 shadow-sm">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
              {service.freelancer.avatarUrl ? (
                <Image
                  src={service.freelancer.avatarUrl}
                  alt={service.freelancer.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-bold text-indigo-600">
                  {service.freelancer.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/freelancers/${service.freelancer.slug}`}
                  className="text-base font-bold text-slate-900 hover:text-indigo-600 truncate"
                >
                  {service.freelancer.name}
                </Link>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-xs text-slate-500 truncate">{service.freelancer.title}</p>
              <div className="text-xs text-amber-500 font-semibold mt-1">
                ★ {service.freelancer.ratingAverage.toFixed(1)} ({service.freelancer.ratingCount} reviews)
              </div>
            </div>

            <Link href={`/freelancers/${service.freelancer.slug}`}>
              <Button variant="outline" size="sm">
                View Full Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* Right 1 Col: Booking Card Form */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 sticky top-24">
            <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs text-slate-500 block uppercase font-medium">Service Fee</span>
                <span className="text-3xl font-extrabold text-slate-900">
                  {formatCurrency(service.price)}
                </span>
              </div>
              <Badge variant="success">Protected Escrow</Badge>
            </div>

            {isOwner ? (
              <div className="p-4 bg-amber-50 text-amber-800 rounded-xl text-xs space-y-1">
                <p className="font-bold">You own this service</p>
                <p>Freelancers cannot submit bookings for their own service listings.</p>
              </div>
            ) : !user ? (
              <div className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sign in as a client to choose a time slot and reserve this service with Elena.
                </p>
                <Link href="/login" className="block">
                  <Button variant="primary" className="w-full">
                    Log in to Book
                  </Button>
                </Link>
              </div>
            ) : (
              <form
                action={async (formData: FormData) => {
                  "use server";
                  const res = await createBookingAction(formData);
                  if (res?.success) {
                    const { redirect } = await import("next/navigation");
                    redirect(`/client/bookings/${res.bookingId}`);
                  }
                }}
                className="space-y-4"
              >
                <input type="hidden" name="serviceId" value={service.id} />
                <input type="hidden" name="freelancerProfileId" value={service.freelancerProfileId} />

                {/* Date Picker */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Select Date
                  </label>
                  <input
                    type="date"
                    name="bookingDate"
                    min={minDateStr}
                    defaultValue={minDateStr}
                    required
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
                  />
                </div>

                {/* Slot Selector */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Select Time Slot
                  </label>
                  <select
                    name="startTime"
                    required
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
                  >
                    <option value="09:00">09:00 AM - 10:00 AM</option>
                    <option value="10:30">10:30 AM - 11:30 AM</option>
                    <option value="13:00">01:00 PM - 02:00 PM</option>
                    <option value="14:30">02:30 PM - 03:30 PM</option>
                    <option value="16:00">04:00 PM - 05:00 PM</option>
                  </select>
                </div>

                {/* Client requirements notes */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Project Requirements / Notes
                  </label>
                  <textarea
                    name="clientNotes"
                    rows={3}
                    placeholder="Briefly describe what you'd like to achieve during this session..."
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white resize-none"
                  />
                </div>

                {/* Summary calculation */}
                <div className="pt-2 text-xs text-slate-500 space-y-1 border-t border-slate-100">
                  <div className="flex justify-between">
                    <span>Base Service Price:</span>
                    <span className="font-semibold text-slate-800">{formatCurrency(service.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform Booking Guarantee:</span>
                    <span className="font-semibold text-emerald-600">Included ($0)</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-1 border-t border-slate-100">
                    <span>Total Due:</span>
                    <span>{formatCurrency(service.price)}</span>
                  </div>
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Request Booking
                </Button>

                <div className="flex items-center gap-1.5 justify-center text-[11px] text-slate-500 pt-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" />
                  <span>No charge until the freelancer accepts</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
