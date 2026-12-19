import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBullhorn, faEnvelope, faFileLines, faNewspaper } from '@fortawesome/free-solid-svg-icons';

const releases = [
  {
    date: 'March 2026',
    title: 'Tourism Launches Role-Based Portal Experience',
    summary: 'New dedicated portals for traveler, guide, admin, and super-admin users are now live.'
  },
  {
    date: 'February 2026',
    title: 'Guide Verification Workflow Goes Live',
    summary: 'Guide approval now includes email verification and admin review with clear SLA tracking.'
  },
  {
    date: 'January 2026',
    title: 'Service Catalog Expanded',
    summary: 'Flights, hotels, activities, restaurants, and transportation sections were refreshed.'
  }
];

const Press = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-indigo-900 via-slate-900 to-cyan-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Company</p>
          <h1 className="mt-2 text-4xl font-black">Press</h1>
          <p className="mt-3 max-w-2xl text-sm text-cyan-100">
            Latest company announcements, media resources, and press contact details.
          </p>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-slate-900">
            <FontAwesomeIcon icon={faNewspaper} className="mr-2 text-cyan-800" />
            Recent Press Releases
          </h2>
          <div className="mt-4 space-y-4">
            {releases.map((release) => (
              <article key={release.title} className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-cyan-800">{release.date}</p>
                <h3 className="mt-1 text-lg font-extrabold text-slate-900">{release.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{release.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-extrabold text-slate-900">
              <FontAwesomeIcon icon={faFileLines} className="mr-2 text-cyan-800" />
              Media Kit
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Brand assets, product screenshots, leadership bios, and approved messaging are available on request.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-extrabold text-slate-900">
              <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-cyan-800" />
              Press Contact
            </h3>
            <p className="mt-2 text-sm text-slate-600">For interviews or media inquiries, contact our communications team.</p>
            <Link to="/contact" className="mt-4 inline-block rounded-xl bg-cyan-800 px-4 py-2 text-sm font-bold text-white hover:bg-cyan-900">
              Contact Press Team
            </Link>
          </article>
        </section>

        <section className="mt-8 rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
          <p className="text-sm font-semibold text-cyan-900">
            <FontAwesomeIcon icon={faBullhorn} className="mr-2" />
            Need background information quickly? Our support and product teams can coordinate a fast response.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Press;
