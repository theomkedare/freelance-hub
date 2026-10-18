import Link from "next/link";
import { Briefcase, ShieldCheck, CalendarCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
          About Freelance Hub
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Connect. Book. Create.
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          We built Freelance Hub to replace outdated freelance job boards with a transparent, calendar-driven marketplace where world-class talent and high-growth clients work together without friction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Direct Availability</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            No more back-and-forth emails asking &quot;when are you free?&quot;. View confirmed schedules and book reserved time slots instantly.
          </p>
        </div>

        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Protected Escrow</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Funds are securely held until deliverables are completed and verified by the client. Both parties remain fully protected.
          </p>
        </div>

        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Verified Reviews Only</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Only clients with completed, paid bookings can submit ratings. Our reputation score is tamper-proof and authentically earned.
          </p>
        </div>
      </div>

      <div className="p-8 sm:p-12 bg-slate-900 text-white rounded-3xl space-y-4 text-center">
        <h2 className="text-2xl font-bold">Ready to experience Freelance Hub?</h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">
          Whether you&apos;re an enterprise looking for high-impact specialists or an independent professional seeking premium clients, your next breakthrough starts here.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link href="/freelancers">
            <Button variant="primary" size="md">
              Browse Freelancers
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="outline" size="md" className="border-slate-700 text-white hover:bg-slate-800">
              Join as a Professional
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
