import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { FreelancerCard } from "@/components/freelancer-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart } from "lucide-react";

export default async function ClientFavoritesPage() {
  const user = await requireRole(["CLIENT", "ADMIN"]);

  let favorites: any[] = [];
  try {
    const dbFavs = await prisma.favorite.findMany({
      where: { clientId: user.id },
      include: {
        freelancerProfile: {
          include: {
            user: true,
            skills: { include: { skill: true } },
            services: { where: { isPublished: true }, take: 1 },
          },
        },
      },
    });

    favorites = dbFavs.map((fav) => ({
      id: fav.freelancerProfile.id,
      userId: fav.freelancerProfile.userId,
      name: fav.freelancerProfile.user.name,
      slug: fav.freelancerProfile.slug,
      title: fav.freelancerProfile.title,
      bio: fav.freelancerProfile.bio,
      avatarUrl: fav.freelancerProfile.user.avatarUrl,
      location: fav.freelancerProfile.location,
      experienceYears: fav.freelancerProfile.experienceYears,
      hourlyRate: fav.freelancerProfile.hourlyRate,
      ratingAverage: fav.freelancerProfile.ratingAverage,
      ratingCount: fav.freelancerProfile.ratingCount,
      skills: fav.freelancerProfile.skills.map((s) => s.skill.name),
      startingPrice: fav.freelancerProfile.services[0]?.price || fav.freelancerProfile.hourlyRate,
      servicesCount: fav.freelancerProfile.services.length,
    }));
  } catch (e) {
    // fallback
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <Link
          href="/client/dashboard"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Saved Favorite Freelancers
        </h1>
        <p className="text-sm text-slate-500">
          Quickly rebook or check in on your preferred independent specialists.
        </p>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((freelancer) => (
            <FreelancerCard key={freelancer.id} freelancer={freelancer} />
          ))}
        </div>
      ) : (
        <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No favorite freelancers saved yet</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Browse our directory of top verified talent and click the save button on profiles you love.
          </p>
          <Link href="/freelancers">
            <Button variant="primary" size="sm">
              Explore Freelancers
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
