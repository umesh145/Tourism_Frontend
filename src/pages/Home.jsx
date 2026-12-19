import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faCircleCheck,
  faCompass,
  faGlobe,
  faMapLocationDot,
  faPlaneDeparture,
  faShieldHalved,
  faStar,
  faUsers
} from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const featureCards = [
  {
    icon: faCompass,
    title: 'Role-Based Experience',
    description: 'Traveler, guide, admin, and super-admin workflows are separated cleanly.'
  },
  {
    icon: faCircleCheck,
    title: 'Verified Guide Workflow',
    description: 'Guides verify email, submit request, and get admin review before activation.'
  },
  {
    icon: faShieldHalved,
    title: 'Secure Access',
    description: 'Protected routes and role checks enforce proper access across all modules.'
  }
];

const roleCards = [
  {
    title: 'Traveler',
    description: 'Build trips, compare services, and track bookings in one workspace.',
    to: '/register',
    action: 'Start As Traveler'
  },
  {
    title: 'Guide',
    description: 'Create destination content once your guide profile is approved by admin.',
    to: '/register',
    action: 'Apply As Guide'
  },
  {
    title: 'Admin / Super Admin',
    description: 'Manage approvals, content, communication, and platform operations.',
    to: '/login',
    action: 'Open Admin Login'
  }
];

const Home = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/destinations`, { params: { limit: 6 } });
        setDestinations(res.data.destinations || []);
      } catch {
        setDestinations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  return (
    <div className="bg-slate-50">
      <section className="relative overflow-hidden border-b border-slate-200 bg-[radial-gradient(circle_at_20%_20%,#d1fae5,transparent_40%),radial-gradient(circle_at_80%_0%,#bae6fd,transparent_45%),linear-gradient(135deg,#f8fafc,#f1f5f9)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center rounded-full bg-teal-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-900">
              Full Role-Based Tourism Platform
            </p>
            <h1 className="mt-5 text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Plan smarter trips with verified guides and structured admin control.
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-700">
              Explore destinations, flights, hotels, transportation, and activities through a clean experience.
              Every role has dedicated navigation, routes, and actions.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-900"
              >
                Create Account
              </Link>
              <Link
                to="/destinations"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
              >
                Explore Destinations
              </Link>
            </div>

            <div className="mt-7 grid max-w-lg grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <p className="text-2xl font-black text-slate-900">500+</p>
                <p className="text-xs font-semibold text-slate-600">Destinations</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <p className="text-2xl font-black text-slate-900">10k+</p>
                <p className="text-xs font-semibold text-slate-600">Travelers</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <p className="text-2xl font-black text-slate-900">4.9</p>
                <p className="text-xs font-semibold text-slate-600">Average Rating</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 className="text-xl font-extrabold text-slate-900">Platform Highlights</h2>
            <div className="mt-4 space-y-3">
              {featureCards.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                      <FontAwesomeIcon icon={feature.icon} />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">{feature.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-slate-900 p-4 text-white">
              <p className="text-sm font-semibold text-slate-200">New Here?</p>
              <p className="mt-1 text-sm text-slate-100">
                Register, verify your email, and login. Guides then submit a verification request for admin review.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black text-slate-900">Choose Your Workspace</h2>
            <p className="mt-2 text-sm text-slate-600">Each role uses separate routes, actions, and nav controls.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {roleCards.map((card) => (
            <article key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900">{card.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{card.description}</p>
              <Link
                to={card.to}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-100"
              >
                {card.action}
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-black text-slate-900">Popular Destinations</h2>
              <p className="mt-2 text-sm text-slate-600">Fresh picks from your destination catalog.</p>
            </div>
            <Link
              to="/destinations"
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-100"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="flex min-h-[220px] items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-teal-700"></div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map((destination) => (
                <Link
                  key={destination._id}
                  to={`/destinations/${destination._id}`}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative h-52">
                    {destination.coverImage?.url ? (
                      <img
                        src={destination.coverImage.url}
                        alt={destination.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-slate-200">
                        <FontAwesomeIcon icon={faGlobe} className="text-4xl text-slate-400" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                    <div className="absolute bottom-3 left-3">
                      <p className="text-lg font-black text-white">{destination.name}</p>
                      <p className="text-xs font-semibold text-slate-100">{destination.country}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="line-clamp-2 text-sm text-slate-600">
                      {destination.shortDescription || destination.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                        <span>
                          <FontAwesomeIcon icon={faStar} className="mr-1 text-amber-500" />
                          {destination.rating || 0}
                        </span>
                        {destination.averageCost && <span>${destination.averageCost}</span>}
                      </div>
                      <span className="text-xs font-bold text-teal-800">
                        View <FontAwesomeIcon icon={faArrowRight} className="ml-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <FontAwesomeIcon icon={faMapLocationDot} className="text-xl text-teal-800" />
          <h3 className="mt-3 text-lg font-extrabold text-slate-900">Destination Intelligence</h3>
          <p className="mt-2 text-sm text-slate-600">Compare destination costs, ratings, and season data quickly.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <FontAwesomeIcon icon={faPlaneDeparture} className="text-xl text-teal-800" />
          <h3 className="mt-3 text-lg font-extrabold text-slate-900">Service Coverage</h3>
          <p className="mt-2 text-sm text-slate-600">Flights, hotels, activities, restaurants, and transport in one flow.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <FontAwesomeIcon icon={faUsers} className="text-xl text-teal-800" />
          <h3 className="mt-3 text-lg font-extrabold text-slate-900">Admin Governance</h3>
          <p className="mt-2 text-sm text-slate-600">Approve guides, manage users, and send platform-wide email updates.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
