import Link from "next/link";
import { Briefcase, UserCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerAction } from "@/app/actions/auth";

export default async function RegisterPage() {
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
        <h1 className="text-2xl font-extrabold text-slate-900">Create an Account</h1>
        <p className="text-sm text-slate-500">
          Choose your account type and start connecting today.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-3xl sm:px-10 space-y-6">
          <form
            action={async (formData: FormData) => {
              "use server";
              await registerAction(formData);
            }}
            className="space-y-4"
          >
            {/* Account Role Selector */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">I want to:</label>
              <div className="grid grid-cols-2 gap-3">
                <label className="border border-slate-200 rounded-xl p-3 flex flex-col items-center gap-1 cursor-pointer hover:border-indigo-400 has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50/50">
                  <input
                    type="radio"
                    name="role"
                    value="CLIENT"
                    defaultChecked
                    className="accent-indigo-600"
                  />
                  <span className="text-xs font-bold text-slate-900 mt-1">Hire Freelancers</span>
                  <span className="text-[10px] text-slate-500">Client Account</span>
                </label>

                <label className="border border-slate-200 rounded-xl p-3 flex flex-col items-center gap-1 cursor-pointer hover:border-indigo-400 has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50/50">
                  <input
                    type="radio"
                    name="role"
                    value="FREELANCER"
                    className="accent-indigo-600"
                  />
                  <span className="text-xs font-bold text-slate-900 mt-1">Offer Services</span>
                  <span className="text-[10px] text-slate-500">Freelancer Account</span>
                </label>
              </div>
            </div>

            <Input
              id="name"
              name="name"
              label="Full Name or Business Name"
              placeholder="e.g. Alex Morgan"
              required
            />

            <Input
              id="email"
              name="email"
              type="email"
              label="Email Address"
              placeholder="alex@example.com"
              required
            />

            <Input
              id="password"
              name="password"
              type="password"
              label="Password (min. 8 characters)"
              placeholder="••••••••"
              required
            />

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Complete Registration
            </Button>
          </form>

          <div className="text-center pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
