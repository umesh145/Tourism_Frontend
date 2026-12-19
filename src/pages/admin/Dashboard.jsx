import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    users: 0,
    guides: 0,
    pendingGuideRequests: 0,
    destinations: 0,
    trips: 0,
    contacts: 0
  });

  const portalBase = user?.role === 'superadmin' ? '/super-admin' : '/admin';

  useEffect(() => {
    const load = async () => {
      if (!user || !['admin', 'superadmin'].includes(user.role)) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`${API_BASE_URL}/admin/stats`);
        setStats((prev) => ({ ...prev, ...(res.data.stats || {}) }));
      } catch {
        // keep defaults
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  const cards = [
    { label: 'Users', value: stats.users, to: `${portalBase}/users` },
    { label: 'Guides', value: stats.guides, to: `${portalBase}/guide-requests` },
    { label: 'Pending Guide Requests', value: stats.pendingGuideRequests, to: `${portalBase}/guide-requests` },
    { label: 'Destinations', value: stats.destinations, to: `${portalBase}/destinations` },
    { label: 'Trips', value: stats.trips, to: `${portalBase}/trips` },
    { label: 'Contacts', value: stats.contacts, to: `${portalBase}/contacts` }
  ];

  return (
    <section className="mx-auto max-w-7xl">
      <div className="rounded-3xl bg-gradient-to-r from-rose-900 to-purple-900 p-8 text-white shadow-xl">
        <h1 className="text-3xl font-black">
          {user?.role === 'superadmin' ? 'Super Admin Command Center' : 'Admin Control Center'}
        </h1>
        <p className="mt-2 text-sm text-white/90">
          Role-separated operations panel for approvals, users, content, and communication.
        </p>
      </div>

      {loading ? (
        <div className="flex min-h-[220px] items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-rose-800"></div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.label}
              to={card.to}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{card.label}</p>
              <p className="mt-2 text-3xl font-black text-slate-900">{card.value}</p>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-extrabold text-slate-900">Priority Actions</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link to={`${portalBase}/guide-requests`} className="rounded-xl bg-amber-100 px-4 py-2 text-sm font-bold text-amber-900">
            Review Guide Requests
          </Link>
          <Link to={`${portalBase}/users`} className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-800">
            Manage Users & Roles
          </Link>
          <Link to={`${portalBase}/email`} className="rounded-xl bg-cyan-100 px-4 py-2 text-sm font-bold text-cyan-900">
            Send Announcement Email
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
