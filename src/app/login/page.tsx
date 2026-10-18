import Link from "next/link";
import { Briefcase, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginAction } from "@/app/actions/auth";

export default async function LoginPage() {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md">
            <Briefcase className="w-5 h-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Freelance<span className="text-indigo-600">Hub</span>
          </span>
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-900">Welcome Back</h1>
        <p className="text-sm text-slate-500">
          Sign in to manage your bookings, services, and profile.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-3xl sm:px-10 space-y-6">
          <form
            action={async (formData: FormData) => {
              "use server";
              await loginAction(formData);
            }}
            className="space-y-4"
          >
            <Input
              id="email"
              name="email"
              type="email"
              label="Email Address"
              placeholder="alex@example.com"
              required
            />

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Sign In
            </Button>
          </form>

          {/* Quick Demo Login Switcher */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center gap-1.5 justify-center text-xs font-semibold text-indigo-700 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Or log in instantly with Demo Accounts:</span>
            </div>
            <form action="/api/auth/demo" method="POST" className="grid grid-cols-3 gap-2">
              <button
                type="submit"
                name="role"
                value="CLIENT"
                className="p-2 text-center text-xs font-medium text-slate-700 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl border border-slate-200 transition-colors"
              >
                Client Demo
              </button>
              <button
                type="submit"
                name="role"
                value="FREELANCER"
                className="p-2 text-center text-xs font-medium text-slate-700 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl border border-slate-200 transition-colors"
              >
                Freelancer Demo
              </button>
              <button
                type="submit"
                name="role"
                value="ADMIN"
                className="p-2 text-center text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl border border-purple-200 transition-colors"
              >
                Admin Demo
              </button>
            </form>
          </div>

          <div className="text-center pt-2">
            <p className="text-xs text-slate-500">
              Don&apos;t have an account yet?{" "}
              <Link href="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
