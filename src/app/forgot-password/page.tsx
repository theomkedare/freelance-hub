import Link from "next/link";
import { Briefcase, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md">
            <Briefcase className="w-5 h-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Freelance<span className="text-indigo-600">Hub</span>
          </span>
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-900">Reset Your Password</h1>
        <p className="text-sm text-slate-500">
          Enter your email and we&apos;ll send you a secure password reset link.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-3xl sm:px-10 space-y-6">
          <form className="space-y-4">
            <Input
              id="email"
              name="email"
              type="email"
              label="Account Email"
              placeholder="alex@example.com"
              required
            />

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Send Reset Instructions
            </Button>
          </form>

          <div className="text-center pt-2 border-t border-slate-100">
            <Link
              href="/login"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-600"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
