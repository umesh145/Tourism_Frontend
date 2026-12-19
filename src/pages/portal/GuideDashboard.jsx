import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const GuideDashboard = () => {
  const { user } = useAuth();
  const status = user?.guideVerificationStatus || 'not_requested';

  const statusLabel = {
    approved: 'Approved',
    pending: 'Pending Review',
    rejected: 'Rejected',
    not_requested: 'Not Requested'
  }[status] || 'Unknown';

  const statusTone = {
    approved: 'bg-emerald-100 text-emerald-800',
    pending: 'bg-amber-100 text-amber-800',
    rejected: 'bg-rose-100 text-rose-800',
    not_requested: 'bg-slate-200 text-slate-700'
  }[status] || 'bg-slate-200 text-slate-700';

  return (
    <section className="mx-auto max-w-7xl">
      <div className="rounded-3xl bg-gradient-to-r from-cyan-800 to-sky-700 p-8 text-white shadow-xl">
        <h1 className="text-3xl font-black">Guide Workspace</h1>
        <p className="mt-2 text-sm text-white/90">
          Your guide routes and actions are isolated here. Admin approval is required before you are recognized as an active guide.
        </p>
        <div className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-bold ${statusTone}`}>
          Status: {statusLabel}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          to="/guide/verification"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <h2 className="text-lg font-extrabold text-slate-900">Verification Center</h2>
          <p className="mt-1 text-sm text-slate-600">Submit request, track review window, and monitor approval status.</p>
        </Link>
        <Link
          to="/guide/content"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <h2 className="text-lg font-extrabold text-slate-900">Guide Content Studio</h2>
          <p className="mt-1 text-sm text-slate-600">Create, edit, and publish your travel guides.</p>
        </Link>
        <Link
          to="/guide/profile"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <h2 className="text-lg font-extrabold text-slate-900">Guide Profile</h2>
          <p className="mt-1 text-sm text-slate-600">Maintain identity, credentials, and personal profile details.</p>
        </Link>
      </div>
    </section>
  );
};

export default GuideDashboard;
