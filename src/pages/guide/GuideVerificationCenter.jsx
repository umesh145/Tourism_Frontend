import { useState } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

const GuideVerificationCenter = () => {
  const { user, requestGuideVerification, refreshUser } = useAuth();
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRequest = async () => {
    setLoading(true);
    const result = await requestGuideVerification(note);
    setLoading(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    setNote('');
    await refreshUser();
  };

  const reviewBy = user?.guideVerificationRequestedAt
    ? new Date(new Date(user.guideVerificationRequestedAt).getTime() + 60 * 60 * 1000)
    : null;

  const status = user?.guideVerificationStatus || 'not_requested';

  return (
    <section className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-black text-slate-900">Guide Verification Center</h1>
      <p className="mt-2 text-sm text-slate-600">
        Request admin verification to become an active guide. Review window target is 1 hour.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-100 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Email Verified</p>
          <p className="mt-2 text-lg font-extrabold text-slate-900">{user?.isVerified ? 'Yes' : 'No'}</p>
        </div>
        <div className="rounded-2xl bg-slate-100 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Guide Status</p>
          <p className="mt-2 text-lg font-extrabold capitalize text-slate-900">{status.replace('_', ' ')}</p>
        </div>
      </div>

      {reviewBy && (
        <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Latest review window target: <strong>{reviewBy.toLocaleString()}</strong>
        </p>
      )}

      {!user?.isApproved && (
        <div className="mt-6 rounded-2xl border border-slate-200 p-4">
          <label htmlFor="guide-note" className="mb-2 block text-sm font-semibold text-slate-700">
            Optional note to admin
          </label>
          <textarea
            id="guide-note"
            rows={4}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
            placeholder="Add supporting details for your guide approval request..."
          />

          <button
            type="button"
            disabled={loading}
            onClick={handleRequest}
            className="mt-4 rounded-xl bg-cyan-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-cyan-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Submitting...' : 'Request Verification'}
          </button>
        </div>
      )}

      {user?.isApproved && (
        <p className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Guide access is active. Admin has approved this account.
        </p>
      )}
    </section>
  );
};

export default GuideVerificationCenter;
