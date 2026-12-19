import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarCheck,
  faChevronDown,
  faChevronUp,
  faCircleQuestion,
  faEnvelope,
  faShieldHalved
} from '@fortawesome/free-solid-svg-icons';

const faqs = [
  {
    id: 'booking-flow',
    q: 'How does trip planning work?',
    a: 'Create a trip from traveler portal, choose destination, dates, travelers, and budget. You can edit and track status anytime.'
  },
  {
    id: 'guide-approval',
    q: 'How do guide approvals work?',
    a: 'Guide signup requires email verification first. After login, guide requests approval and admin reviews the request before activation.'
  },
  {
    id: 'account-security',
    q: 'Why do I need to verify email?',
    a: 'Email verification secures account ownership and is required before login for all roles.'
  },
  {
    id: 'admin-control',
    q: 'What can admins manage?',
    a: 'Admins can manage users, guide requests, destinations, trips, contacts, and send email announcements.'
  }
];

const HelpCenter = () => {
  const [openFaq, setOpenFaq] = useState('booking-flow');

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-sky-900 via-cyan-900 to-teal-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Support</p>
          <h1 className="mt-2 text-4xl font-black">Help Center</h1>
          <p className="mt-3 text-sm text-cyan-100">Find quick answers and support paths for account, trips, and guide workflows.</p>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <Link to="/support" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:bg-slate-50">
            <FontAwesomeIcon icon={faCircleQuestion} className="text-xl text-cyan-800" />
            <h2 className="mt-3 text-lg font-extrabold text-slate-900">Support Hub</h2>
            <p className="mt-1 text-sm text-slate-600">Open the full support page with additional help topics.</p>
          </Link>
          <Link to="/contact" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:bg-slate-50">
            <FontAwesomeIcon icon={faEnvelope} className="text-xl text-cyan-800" />
            <h2 className="mt-3 text-lg font-extrabold text-slate-900">Contact Team</h2>
            <p className="mt-1 text-sm text-slate-600">Reach us directly for account or booking support.</p>
          </Link>
          <Link to="/terms" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:bg-slate-50">
            <FontAwesomeIcon icon={faShieldHalved} className="text-xl text-cyan-800" />
            <h2 className="mt-3 text-lg font-extrabold text-slate-900">Policies</h2>
            <p className="mt-1 text-sm text-slate-600">Review terms, privacy, and platform usage policies.</p>
          </Link>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-slate-900">
            <FontAwesomeIcon icon={faCalendarCheck} className="mr-2 text-cyan-800" />
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
              <article key={faq.id} className="rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setOpenFaq((prev) => (prev === faq.id ? '' : faq.id))}
                  className="flex w-full items-center justify-between px-4 py-3 text-left"
                >
                  <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                  <FontAwesomeIcon icon={openFaq === faq.id ? faChevronUp : faChevronDown} className="text-slate-500" />
                </button>
                {openFaq === faq.id && <p className="px-4 pb-4 text-sm text-slate-600">{faq.a}</p>}
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HelpCenter;
