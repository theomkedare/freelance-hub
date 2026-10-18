export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Terms of Service</h1>
        <p className="text-sm text-slate-500 mt-1">Last revised: October 2026</p>
      </div>

      <div className="prose prose-slate max-w-none space-y-6 text-sm text-slate-700 leading-relaxed bg-white p-8 rounded-3xl border border-slate-200">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Freelance Hub platform (&quot;Freelance Hub&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, you must not use our website, services, or marketplace discovery features.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Marketplace Roles & Account Types</h2>
          <p>
            Clients register to discover, communicate with, and book service sessions from independent professionals. Freelancers register to publish service packages, configure weekly working availability, and accept client reservations. Administrative roles are protected and granted solely through internal verification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Booking Policy, Confirmations & Cancellations</h2>
          <p>
            Submitting a booking request reserves a requested time slot subject to freelancer acceptance. Both parties may cancel eligible upcoming bookings before completion by providing an explicit cancellation reason. Once marked completed, bookings cannot be cancelled.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. Authentic Reviews & Platform Conduct</h2>
          <p>
            Only clients with completed, paid bookings are eligible to review a freelancer. Solicitations of off-platform payments, harassment, fraudulent portfolio items, or abusive conduct will result in immediate account suspension.
          </p>
        </section>
      </div>
    </div>
  );
}
