export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mt-1">Last revised: October 2026</p>
      </div>

      <div className="prose prose-slate max-w-none space-y-6 text-sm text-slate-700 leading-relaxed bg-white p-8 rounded-3xl border border-slate-200">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
          <p>
            We collect account profile information (such as name, email address, avatar, professional title, biography, skills, and portfolio samples) and booking telemetry necessary to operate the platform and prevent overlapping reservation conflicts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. How We Protect Your Data</h2>
          <p>
            Passwords and sensitive credentials are encrypted using industry-standard hashing. All communication is routed over TLS. Secrets and private keys are never stored in browser-accessible client bundles or repository files.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Third-Party Infrastructure</h2>
          <p>
            Freelance Hub utilizes Supabase for database storage, managed connection pooling, and authenticated session management. No private user telemetry is sold to advertisers or third parties.
          </p>
        </section>
      </div>
    </div>
  );
}
