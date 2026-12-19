import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarCheck,
  faCompass,
  faListCheck,
  faRoute,
  faSuitcaseRolling
} from '@fortawesome/free-solid-svg-icons';

const steps = [
  {
    icon: faCompass,
    title: 'Choose Destination',
    description: 'Compare destinations by country, budget, season, and traveler ratings.'
  },
  {
    icon: faCalendarCheck,
    title: 'Set Dates & Travelers',
    description: 'Add start/end dates, traveler count, and trip preferences.'
  },
  {
    icon: faSuitcaseRolling,
    title: 'Estimate Budget',
    description: 'Set budget target and align accommodation + transport choices.'
  },
  {
    icon: faRoute,
    title: 'Build Your Itinerary',
    description: 'Track activities, notes, and transportation in one organized plan.'
  }
];

const TripPlanning = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-teal-900 to-cyan-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Destinations</p>
          <h1 className="mt-2 text-4xl font-black">Trip Planning</h1>
          <p className="mt-3 max-w-2xl text-sm text-cyan-100">
            Plan smarter with a structured flow for destination choice, schedule, budget, and trip preferences.
          </p>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-800">Step {index + 1}</p>
              <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                <FontAwesomeIcon icon={step.icon} className="mr-2 text-cyan-800" />
                {step.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{step.description}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-slate-900">
            <FontAwesomeIcon icon={faListCheck} className="mr-2 text-cyan-800" />
            Planning Checklist
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>Define destination and total budget</li>
            <li>Finalize trip dates and number of travelers</li>
            <li>Set accommodation and transportation preferences</li>
            <li>Add notes for activities and special requirements</li>
            <li>Review and track trip status after creation</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/register" className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-bold text-white hover:bg-teal-900">
              Start Planning
            </Link>
            <Link to="/destinations" className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">
              Browse Destinations
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TripPlanning;
