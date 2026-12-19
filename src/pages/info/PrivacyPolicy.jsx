const sections = [
  {
    title: 'Information We Collect',
    body:
      'We collect account details, trip preferences, support interactions, and activity logs required to provide platform functionality.'
  },
  {
    title: 'How We Use Data',
    body:
      'Data is used for authentication, trip planning, role-based access, guide verification workflows, and service improvements.'
  },
  {
    title: 'Data Sharing',
    body:
      'We do not sell personal data. We may share required information with trusted service providers for hosting, email, and security operations.'
  },
  {
    title: 'Data Retention',
    body:
      'We retain data only as long as needed for product and legal obligations, then securely archive or delete records.'
  },
  {
    title: 'Your Rights',
    body:
      'You may request account data updates or deletion, subject to applicable law and security requirements.'
  }
];

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-cyan-900 to-sky-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Support</p>
          <h1 className="mt-2 text-4xl font-black">Privacy Policy</h1>
          <p className="mt-2 text-sm text-cyan-100">Effective date: March 29, 2026</p>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">
            This policy explains how Tourism collects, processes, and protects personal information across traveler,
            guide, admin, and super-admin experiences.
          </p>

          <div className="mt-6 space-y-5">
            {sections.map((section) => (
              <article key={section.title}>
                <h2 className="text-xl font-extrabold text-slate-900">{section.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{section.body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
