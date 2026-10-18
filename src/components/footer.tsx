import Link from "next/link";
import { Briefcase, Heart, Shield, CheckCircle2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Freelance<span className="text-indigo-400">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Connect. Book. Create. The modern freelance marketplace for top software engineers, UI/UX designers, educators, and creative professionals.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Verified Profiles & Secure Escrow Bookings</span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/freelancers?category=web-development" className="hover:text-indigo-400 transition-colors">
                  Web & Software Development
                </Link>
              </li>
              <li>
                <Link href="/freelancers?category=design-creative" className="hover:text-indigo-400 transition-colors">
                  Design & UI/UX
                </Link>
              </li>
              <li>
                <Link href="/freelancers?category=tutoring-education" className="hover:text-indigo-400 transition-colors">
                  Tutoring & STEM Education
                </Link>
              </li>
              <li>
                <Link href="/freelancers?category=photography-video" className="hover:text-indigo-400 transition-colors">
                  Photography & Video Editing
                </Link>
              </li>
              <li>
                <Link href="/freelancers?category=fitness-wellness" className="hover:text-indigo-400 transition-colors">
                  Fitness & Wellness Coaching
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/freelancers" className="hover:text-indigo-400 transition-colors">
                  Browse All Freelancers
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-indigo-400 transition-colors">
                  Become a Freelancer
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-indigo-400 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-400 transition-colors">
                  Support & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Trust & Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/terms" className="hover:text-indigo-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-indigo-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-indigo-400 transition-colors">
                  Booking & Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Freelance Hub Platform. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with precision for presentation & commercial scale</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
