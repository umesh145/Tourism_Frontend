import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBriefcase,
  faGlobe,
  faHeart,
  faLaptopCode,
  faPeopleGroup,
  faRocket
} from '@fortawesome/free-solid-svg-icons';

const roles = [
  {
    title: 'Frontend Engineer',
    team: 'Product Engineering',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    description: 'Build delightful travel booking interfaces with React and design systems.'
  },
  {
    title: 'Backend Engineer',
    team: 'Platform',
    location: 'Remote / Bengaluru',
    type: 'Full-time',
    description: 'Scale APIs for trips, guides, and operations with strong reliability standards.'
  },
  {
    title: 'Travel Operations Specialist',
    team: 'Operations',
    location: 'On-site / Hybrid',
    type: 'Full-time',
    description: 'Coordinate destination content quality and partner onboarding workflows.'
  }
];

const values = [
  {
    icon: faPeopleGroup,
    title: 'People First',
    description: 'We build for travelers, guides, and teams with empathy and clarity.'
  },
  {
    icon: faRocket,
    title: 'Move With Ownership',
    description: 'Every role owns outcomes end-to-end, not just isolated tasks.'
  },
  {
    icon: faGlobe,
    title: 'Global Mindset',
    description: 'We create products that support travel across cultures and regions.'
  }
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-cyan-900 to-teal-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Company</p>
          <h1 className="mt-2 text-4xl font-black">Careers</h1>
          <p className="mt-3 max-w-2xl text-sm text-cyan-100">
            Join a team building a structured travel platform with real impact across traveler and guide ecosystems.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-black text-slate-900">Open Roles</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {roles.map((role) => (
              <article key={role.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-extrabold text-slate-900">{role.title}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-cyan-800">
                  {role.team} | {role.type}
                </p>
                <p className="mt-2 text-sm text-slate-600">{role.description}</p>
                <p className="mt-3 text-xs font-semibold text-slate-500">
                  <FontAwesomeIcon icon={faBriefcase} className="mr-1" />
                  {role.location}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-slate-900">How We Work</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <FontAwesomeIcon icon={value.icon} className="text-xl text-cyan-800" />
                <h3 className="mt-3 text-lg font-extrabold text-slate-900">{value.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-900">Application Process</h2>
          <p className="mt-2 text-sm text-slate-600">
            Resume review, intro call, technical or functional interview, team fit discussion, and offer.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-bold text-white hover:bg-teal-900">
              Apply via Contact
            </Link>
            <Link to="/about" className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">
              Learn About Us
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            We welcome diverse backgrounds and support flexible work for eligible roles.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Careers;
