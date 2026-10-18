import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  CheckCircle2,
  Calendar,
  Clock,
  Shield,
  Star,
  ExternalLink,
  Flag,
  Sparkles,
} from "lucide-react";
import { RatingStars } from "@/components/rating-stars";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/service-card";
import { prisma } from "@/lib/prisma";
import { INITIAL_FREELANCERS } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { getCurrentUser } from "@/lib/auth";

interface FreelancerPageProps {
  params: Promise<{ slug: string }>;
}

export default async function FreelancerProfilePage({ params }: FreelancerPageProps) {
  const { slug } = await params;
  const currentUser = await getCurrentUser();

  let freelancer: any = null;

  try {
    const dbFreelancer = await prisma.freelancerProfile.findUnique({
      where: { slug },
      include: {
        user: true,
        skills: { include: { skill: true } },
        services: { where: { isPublished: true }, include: { category: true } },
        portfolios: true,
        reviews: {
          include: { client: true },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    });

    if (dbFreelancer) {
      freelancer = {
        id: dbFreelancer.id,
        userId: dbFreelancer.userId,
        name: dbFreelancer.user.name,
        slug: dbFreelancer.slug,
        title: dbFreelancer.title,
        bio: dbFreelancer.bio,
        avatarUrl: dbFreelancer.user.avatarUrl,
        location: dbFreelancer.location,
        experienceYears: dbFreelancer.experienceYears,
        hourlyRate: dbFreelancer.hourlyRate,
        ratingAverage: dbFreelancer.ratingAverage,
        ratingCount: dbFreelancer.ratingCount,
        skills: dbFreelancer.skills.map((s) => s.skill.name),
        services: dbFreelancer.services.map((s) => ({
          id: s.id,
          title: s.title,
          slug: s.slug,
          description: s.description,
          price: s.price,
          durationMinutes: s.durationMinutes,
          deliveryDays: s.deliveryDays,
          categoryName: s.category.name,
          freelancerName: dbFreelancer.user.name,
        })),
        portfolios: dbFreelancer.portfolios,
        reviews: dbFreelancer.reviews.map((r) => ({
          id: r.id,
          clientName: r.client.name,
          clientAvatar: r.client.avatarUrl,
          rating: r.rating,
          comment: r.comment,
          createdAt: r.createdAt,
        })),
      };
    }
  } catch (e) {
    // Database query error handled by fallback
  }

  // Fallback to mock data if not in DB
  if (!freelancer) {
    const mock = INITIAL_FREELANCERS.find((f) => f.slug === slug);
    if (!mock) {
      notFound();
    }
    freelancer = {
      id: "fl-mock-demo",
      userId: "usr-mock-demo",
      name: mock.name,
      slug: mock.slug,
      title: mock.title,
      bio: mock.bio,
      avatarUrl: mock.avatarUrl,
      location: mock.location,
      experienceYears: mock.experienceYears,
      hourlyRate: mock.hourlyRate,
      ratingAverage: mock.ratingAverage,
      ratingCount: mock.ratingCount,
      skills: mock.skills,
      services: mock.services.map((s) => ({
        id: `svc-${s.slug}`,
        title: s.title,
        slug: s.slug,
        description: s.description,
        price: s.price,
        durationMinutes: s.durationMinutes,
        deliveryDays: s.deliveryDays,
        categoryName: "Professional Services",
        freelancerName: mock.name,
      })),
      portfolios: mock.portfolios,
      reviews: [
        {
          id: "rev-1",
          clientName: "David Miller",
          rating: 5,
          comment: "Outstanding communication, punctual booking, and delivered high quality code. Highly recommended!",
          createdAt: new Date(),
        },
      ],
    };
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Avatar */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl overflow-hidden bg-slate-100 border-2 border-indigo-100 flex-shrink-0 shadow-md">
            {freelancer.avatarUrl ? (
              <Image
                src={freelancer.avatarUrl}
                alt={freelancer.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-bold text-3xl text-indigo-600 bg-indigo-50">
                {freelancer.name.charAt(0)}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {freelancer.name}
                </h1>
                <span title="Verified Independent Professional">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {currentUser?.id !== freelancer.userId && (
                  <a href="#services">
                    <Button variant="primary" size="md">
                      Book a Service
                    </Button>
                  </a>
                )}
              </div>
            </div>

            <p className="text-base text-slate-700 font-medium">{freelancer.title}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 pt-1">
              <RatingStars
                rating={freelancer.ratingAverage}
                count={freelancer.ratingCount}
                size="md"
              />
              {freelancer.location && (
                <div className="flex items-center gap-1 text-slate-500">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{freelancer.location}</span>
                </div>
              )}
              <div className="text-slate-500">
                <span className="font-semibold text-slate-800">{freelancer.experienceYears}+ years</span> experience
              </div>
              <div className="text-slate-500">
                Hourly rate: <span className="font-bold text-slate-900">{formatCurrency(freelancer.hourlyRate)}</span>/hr
              </div>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {freelancer.skills.map((skill: string) => (
                <Badge key={skill} variant="default" className="text-xs px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-8 pt-6 border-t border-slate-100">
          <h2 className="text-base font-bold text-slate-900 mb-2">About Me</h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-4xl whitespace-pre-line">
            {freelancer.bio}
          </p>
        </div>
      </div>

      {/* Available Services Section */}
      <section id="services" className="space-y-6 scroll-mt-24">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Services & Booking Options
            </h2>
            <p className="text-sm text-slate-500">
              Select a predefined service package to reserve a confirmed time slot.
            </p>
          </div>
        </div>

        {freelancer.services.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {freelancer.services.map((svc: any) => (
              <ServiceCard key={svc.id} service={svc} />
            ))}
          </div>
        ) : (
          <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center text-slate-500">
            No public services currently listed.
          </div>
        )}
      </section>

      {/* Portfolio Gallery */}
      {freelancer.portfolios && freelancer.portfolios.length > 0 && (
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Portfolio Cases
            </h2>
            <p className="text-sm text-slate-500">
              Representative examples of past client deliverables and projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {freelancer.portfolios.map((item: any) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-48 w-full bg-slate-100">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                    {item.projectUrl && (
                      <a
                        href={item.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-medium"
                      >
                        Visit Link <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Client Reviews Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Verified Client Reviews
            </h2>
            <p className="text-sm text-slate-500">
              Only clients with completed bookings are permitted to submit reviews.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <RatingStars
              rating={freelancer.ratingAverage}
              count={freelancer.ratingCount}
              size="md"
            />
          </div>
        </div>

        {freelancer.reviews && freelancer.reviews.length > 0 ? (
          <div className="space-y-4">
            {freelancer.reviews.map((rev: any) => (
              <div
                key={rev.id}
                className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-xs flex items-center justify-center">
                      {rev.clientName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{rev.clientName}</p>
                      <p className="text-[11px] text-slate-400">{formatDate(rev.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? "fill-amber-400" : "text-slate-200 fill-slate-100"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center text-slate-500">
            No client reviews posted yet. Be the first to book and review!
          </div>
        )}
      </section>
    </div>
  );
}
