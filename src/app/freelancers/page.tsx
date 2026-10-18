import Link from "next/link";
import { Search, Filter, RotateCcw, SlidersHorizontal } from "lucide-react";
import { FreelancerCard } from "@/components/freelancer-card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { INITIAL_FREELANCERS, INITIAL_CATEGORIES, INITIAL_SKILLS } from "@/lib/mock-data";

interface SearchParamsProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    skill?: string;
    minPrice?: string;
    maxPrice?: string;
    minRating?: string;
    sort?: string;
  }>;
}

export default async function FreelancersPage({ searchParams }: SearchParamsProps) {
  const params = await searchParams;
  const q = params.q?.trim().toLowerCase() || "";
  const categorySlug = params.category || "";
  const skillParam = params.skill || "";
  const minPrice = params.minPrice ? Number(params.minPrice) : 0;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : 10000;
  const minRating = params.minRating ? Number(params.minRating) : 0;
  const sort = params.sort || "rating";

  let freelancers: any[] = [];

  try {
    const whereClause: any = {
      isPublished: true,
      user: { status: "ACTIVE" },
    };

    if (q) {
      whereClause.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { bio: { contains: q, mode: "insensitive" } },
        { user: { name: { contains: q, mode: "insensitive" } } },
      ];
    }

    if (minRating > 0) {
      whereClause.ratingAverage = { gte: minRating };
    }

    if (categorySlug) {
      whereClause.services = {
        some: {
          category: { slug: categorySlug },
          isPublished: true,
        },
      };
    }

    if (skillParam) {
      whereClause.skills = {
        some: {
          skill: { name: { equals: skillParam, mode: "insensitive" } },
        },
      };
    }

    let orderBy: any = { ratingAverage: "desc" };
    if (sort === "price-low") orderBy = { hourlyRate: "asc" };
    if (sort === "price-high") orderBy = { hourlyRate: "desc" };
    if (sort === "newest") orderBy = { createdAt: "desc" };

    const dbFreelancers = await prisma.freelancerProfile.findMany({
      where: whereClause,
      include: {
        user: true,
        skills: { include: { skill: true } },
        services: { where: { isPublished: true }, orderBy: { price: "asc" } },
      },
      orderBy,
    });

    if (dbFreelancers.length > 0) {
      freelancers = dbFreelancers.map((f) => ({
        id: f.id,
        userId: f.userId,
        name: f.user.name,
        slug: f.slug,
        title: f.title,
        bio: f.bio,
        avatarUrl: f.user.avatarUrl,
        location: f.location,
        experienceYears: f.experienceYears,
        hourlyRate: f.hourlyRate,
        ratingAverage: f.ratingAverage,
        ratingCount: f.ratingCount,
        skills: f.skills.map((s) => s.skill.name),
        startingPrice: f.services[0]?.price || f.hourlyRate,
        servicesCount: f.services.length,
      }));
    }
  } catch (e) {
    // Database query fallback
  }

  // Fallback filtering over demo data if database returned empty
  if (freelancers.length === 0) {
    freelancers = INITIAL_FREELANCERS.filter((f) => {
      const matchQ =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.title.toLowerCase().includes(q) ||
        f.bio.toLowerCase().includes(q) ||
        f.skills.some((s) => s.toLowerCase().includes(q));

      const matchCategory = !categorySlug || f.categorySlug === categorySlug;
      const matchSkill = !skillParam || f.skills.includes(skillParam);
      const matchRating = f.ratingAverage >= minRating;
      const startingPrice = f.services[0]?.price || f.hourlyRate;
      const matchPrice = startingPrice >= minPrice && startingPrice <= maxPrice;

      return matchQ && matchCategory && matchSkill && matchRating && matchPrice;
    }).map((f, i) => ({
      id: `fl-mock-${i}`,
      userId: `usr-mock-${i}`,
      name: f.name,
      slug: f.slug,
      title: f.title,
      bio: f.bio,
      avatarUrl: f.avatarUrl,
      location: f.location,
      experienceYears: f.experienceYears,
      hourlyRate: f.hourlyRate,
      ratingAverage: f.ratingAverage,
      ratingCount: f.ratingCount,
      skills: f.skills,
      startingPrice: f.services[0]?.price || f.hourlyRate,
      servicesCount: f.services.length,
    }));

    if (sort === "price-low") {
      freelancers.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sort === "price-high") {
      freelancers.sort((a, b) => b.startingPrice - a.startingPrice);
    } else {
      freelancers.sort((a, b) => b.ratingAverage - a.ratingAverage);
    }
  }

  const hasActiveFilters = Boolean(q || categorySlug || skillParam || minRating > 0 || minPrice > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Find Top Freelance Talent
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse verified independent specialists with guaranteed calendar availability.
          </p>
        </div>

        <div className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-900">{freelancers.length}</span> professionals
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <form method="GET" action="/freelancers" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="md:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                name="q"
                defaultValue={q}
                placeholder="Search by name, skill, or keyword..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
              />
            </div>

            {/* Category Select */}
            <div>
              <select
                name="category"
                defaultValue={categorySlug}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
              >
                <option value="">All Categories</option>
                {INITIAL_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div>
              <select
                name="sort"
                defaultValue={sort}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
              >
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest Members</option>
              </select>
            </div>
          </div>

          {/* Secondary filter chips: Skills & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-slate-500 mr-1">Skills:</span>
              {INITIAL_SKILLS.slice(0, 7).map((s) => {
                const isActive = skillParam === s.name;
                return (
                  <Link
                    key={s.slug}
                    href={`/freelancers?skill=${encodeURIComponent(s.name)}${categorySlug ? `&category=${categorySlug}` : ""}`}
                    className={`px-2.5 py-1 rounded-full border transition-colors ${
                      isActive
                        ? "bg-indigo-600 text-white border-indigo-600 font-medium"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {s.name}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <Link href="/freelancers">
                  <Button variant="ghost" size="sm" type="button" className="text-xs gap-1 text-slate-500">
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Filters
                  </Button>
                </Link>
              )}
              <Button type="submit" variant="primary" size="sm">
                Apply Filters
              </Button>
            </div>
          </div>
        </form>
      </div>

      {/* Results Grid */}
      {freelancers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {freelancers.map((freelancer) => (
            <FreelancerCard key={freelancer.id} freelancer={freelancer} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No freelancers matched your criteria</h3>
          <p className="text-sm text-slate-500">
            Try adjusting your search query, removing skill filters, or resetting the filter options.
          </p>
          <Link href="/freelancers">
            <Button variant="outline" size="sm" className="mt-2">
              Clear All Filters
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
