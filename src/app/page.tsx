import Link from "next/link";
import {
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
  Star,
  Zap,
  Code2,
  Palette,
  GraduationCap,
  Camera,
  Dumbbell,
  FileText,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FreelancerCard } from "@/components/freelancer-card";
import { prisma } from "@/lib/prisma";
import { INITIAL_FREELANCERS, INITIAL_CATEGORIES } from "@/lib/mock-data";

export default async function HomePage() {
  // Try fetching published freelancers from DB, fallback to demonstration seed data
  let freelancers: any[] = [];
  try {
    const dbFreelancers = await prisma.freelancerProfile.findMany({
      where: { isPublished: true },
      take: 6,
      include: {
        user: true,
        skills: { include: { skill: true } },
        services: { where: { isPublished: true }, take: 1, orderBy: { price: "asc" } },
      },
      orderBy: { ratingAverage: "desc" },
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
    // DB not yet populated or offline
  }

  // Fallback to demonstration seed data if DB returned 0
  if (freelancers.length === 0) {
    freelancers = INITIAL_FREELANCERS.map((f, i) => ({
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
  }

  const categoryIcons: Record<string, any> = {
    Code2: Code2,
    Palette: Palette,
    GraduationCap: GraduationCap,
    Camera: Camera,
    Dumbbell: Dumbbell,
    FileText: FileText,
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-white to-slate-50 pt-16 pb-24 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 border border-indigo-200/60 text-indigo-700 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>The Premier Marketplace for Independent Experts</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
            Connect with elite talent. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-600">
              Book real time slots. Create boldly.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover verified software engineers, visual designers, tutors, photographers, and fitness coaches. Guaranteed calendar availability and zero middlemen friction.
          </p>

          {/* Prominent Search Bar */}
          <div className="max-w-2xl mx-auto mt-6">
            <form
              action="/freelancers"
              method="GET"
              className="p-2 sm:p-2.5 bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-200 flex flex-col sm:flex-row items-center gap-2"
            >
              <div className="flex items-center gap-3 px-3 py-2 flex-1 w-full">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  name="q"
                  placeholder="Try 'React Developer', 'UI Design', or 'Math Tutor'..."
                  className="w-full text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto px-8 gap-2">
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>

            {/* Popular tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-slate-500">
              <span className="font-medium text-slate-700">Popular:</span>
              <Link href="/freelancers?q=React" className="hover:text-indigo-600 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                React & Next.js
              </Link>
              <Link href="/freelancers?q=Figma" className="hover:text-indigo-600 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                Figma & UI/UX
              </Link>
              <Link href="/freelancers?category=tutoring-education" className="hover:text-indigo-600 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                STEM Tutoring
              </Link>
              <Link href="/freelancers?category=photography-video" className="hover:text-indigo-600 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                4K Video
              </Link>
            </div>
          </div>

          {/* Key Trust Stats */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-slate-200/70">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">100%</p>
              <p className="text-xs sm:text-sm text-slate-500">Verified Credentials</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">Real-Time</p>
              <p className="text-xs sm:text-sm text-slate-500">Availability Booking</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">4.9 / 5.0</p>
              <p className="text-xs sm:text-sm text-slate-500">Average Client Rating</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">Protected</p>
              <p className="text-xs sm:text-sm text-slate-500">Escrow Milestone Flow</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Explore Top Categories
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Find specialized domain experts ready to take on your most demanding projects.
            </p>
          </div>
          <Link href="/freelancers" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
            Browse all categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INITIAL_CATEGORIES.map((cat) => {
            const IconComponent = categoryIcons[cat.icon] || Code2;
            return (
              <Link
                key={cat.slug}
                href={`/freelancers?category=${cat.slug}`}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all duration-200 group flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Freelancers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Available This Week</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
              Featured Independent Professionals
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Top rated talent with proven track records and verified portfolio cases.
            </p>
          </div>
          <Link href="/freelancers">
            <Button variant="outline" size="sm" className="gap-1.5">
              View All Freelancers
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {freelancers.map((freelancer) => (
            <FreelancerCard key={freelancer.id} freelancer={freelancer} />
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-900 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              How Freelance Hub Works
            </h2>
            <p className="text-sm text-slate-400">
              Simple, transparent, and built for both high-impact clients and independent professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700/60 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg">
                1
              </div>
              <h3 className="text-lg font-bold text-white">Discover & Filter</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Filter by verified skill, pricing tier, client rating, and instant calendar availability without endless back-and-forth messaging.
              </p>
            </div>

            <div className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700/60 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg">
                2
              </div>
              <h3 className="text-lg font-bold text-white">Book Confirmed Time Slots</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Select specific dates and times directly on the freelancer's real availability engine. The server validates zero overlap conflicts.
              </p>
            </div>

            <div className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700/60 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg">
                3
              </div>
              <h3 className="text-lg font-bold text-white">Collaborate & Review</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Receive completed deliverables, mark bookings complete, and submit authentic ratings that shape the marketplace reputation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demonstration Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="purple">Demonstration Reviews</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Trusted by clients and creators alike
          </h2>
          <p className="text-sm text-slate-500">
            Real feedback simulated from completed platform bookings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-700 italic leading-relaxed">
              &quot;Elena built our entire Next.js SaaS MVP on time and with cleaner TypeScript code than our in-house engineers wrote. Booking her on Freelance Hub was seamless.&quot;
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 text-xs font-bold flex items-center justify-center text-slate-700">
                TC
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Tom Callahan</p>
                <p className="text-[10px] text-slate-500">Founder, CloudScale Inc.</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-700 italic leading-relaxed">
              &quot;Marcus transformed our messy Figma files into a clean, unified design token system. We saved weeks of developer clarification.&quot;
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 text-xs font-bold flex items-center justify-center text-slate-700">
                SL
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Sarah Lin</p>
                <p className="text-[10px] text-slate-500">Head of Product, Waveform</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-700 italic leading-relaxed">
              &quot;Dr. Priya tutored me through my master&apos;s level algorithms course. Her conceptual clarity turned an impossible exam into an A+.&quot;
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 text-xs font-bold flex items-center justify-center text-slate-700">
                RD
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Rohan Desai</p>
                <p className="text-[10px] text-slate-500">CS Graduate Student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Freelancer Onboarding Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-900 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-4 max-w-xl text-center lg:text-left">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-bold">
              Join as a Professional
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to grow your independent client roster?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              List your services, configure your own weekly schedule, accept direct client bookings, and keep your business organized in one platform.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs text-indigo-200">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Zero Commission on First 5 Bookings</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Custom Availability Engine</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/register">
              <Button variant="primary" size="lg" className="bg-white text-indigo-950 hover:bg-slate-100 font-bold shadow-lg">
                Create Freelancer Profile
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="border-indigo-400 text-white hover:bg-indigo-800/40">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500">
            Everything you need to know about discovery, bookings, and payments.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <h3 className="font-bold text-slate-900 text-base">
              How does the booking and time slot confirmation work?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Freelancers define their weekly schedules and specific date exceptions. When a client requests a booking, the server verifies that no conflicting accepted booking exists. The freelancer can then accept or reject the request.
            </p>
          </div>

          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <h3 className="font-bold text-slate-900 text-base">
              Can I cancel a booking after submitting it?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Yes. Both clients and freelancers can cancel eligible upcoming bookings before completion by providing an explicit cancellation reason.
            </p>
          </div>

          <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
            <h3 className="font-bold text-slate-900 text-base">
              How are reviews verified?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Reviews can only be submitted by clients who have completed an accepted booking. Duplicate reviews are strictly prevented by database constraints.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
