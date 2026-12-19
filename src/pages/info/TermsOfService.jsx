const clauses = [
  {
    title: 'Account Responsibility',
    text: 'Users are responsible for maintaining account credentials and ensuring profile data is accurate.'
  },
  {
    title: 'Role-Based Access',
    text: 'Platform access is controlled by assigned role. Unauthorized attempts to access restricted modules are prohibited.'
  },
  {
    title: 'Guide Verification',
    text: 'Guide role activation requires email verification and admin approval. Approval decisions may include additional review.'
  },
  {
    title: 'Service Availability',
    text: 'We aim for high uptime but do not guarantee uninterrupted access during maintenance or external service disruptions.'
  },
  {
    title: 'Acceptable Use',
    text: 'Users must not misuse content, upload harmful material, or interfere with platform operations.'
  },
  {
    title: 'Termination',
    text: 'We may suspend accounts violating terms, security rules, or legal requirements.'
  }
];

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-900 to-cyan-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Support</p>
          <h1 className="mt-2 text-4xl font-black">Terms of Service</h1>
          <p className="mt-2 text-sm text-cyan-100">Effective date: March 29, 2026</p>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">
            These terms govern use of Tourism platform features including account management, trip planning, guide
            operations, and administration tools.
          </p>

          <div className="mt-6 space-y-5">
            {clauses.map((clause) => (
              <article key={clause.title}>
                <h2 className="text-xl font-extrabold text-slate-900">{clause.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{clause.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;
