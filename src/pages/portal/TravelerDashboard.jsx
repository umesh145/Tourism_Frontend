import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const TravelerDashboard = () => {
  const { user } = useAuth();

  const cards = [
    { title: 'Plan New Trip', description: 'Create itinerary, dates, and budget.', to: '/traveler/trips/new' },
    { title: 'My Trips', description: 'Review your planned and completed trips.', to: '/traveler/trips' },
    { title: 'My Bookings', description: 'Track reservations and confirmations.', to: '/traveler/bookings' },
    { title: 'Wishlist', description: 'Save places and activities for later.', to: '/traveler/wishlist' },
    { title: 'Flight Search', description: 'Compare flights with flexible filters.', to: '/flights' },
    { title: 'Profile', description: 'Update profile, password, and preferences.', to: '/traveler/profile' }
  ];

  return (
    <section className="mx-auto max-w-7xl">
      <div className="rounded-3xl bg-gradient-to-r from-teal-700 to-cyan-700 p-8 text-white shadow-xl">
        <h1 className="text-3xl font-black">
          Traveler Workspace
        </h1>
        <p className="mt-2 text-sm text-white/90">
          Welcome back {user?.firstName || 'Traveler'}. Your traveler routes and actions are isolated in this portal.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-lg font-extrabold text-slate-900">{card.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{card.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TravelerDashboard;
