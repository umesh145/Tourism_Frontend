import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const GuideRequests = () => {
  const [statusFilter, setStatusFilter] = useState('pending');
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noteByGuide, setNoteByGuide] = useState({});

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/admin/guide-requests`, {
        params: { status: statusFilter }
      });
      setGuides(res.data.guides || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load guide requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const reviewRequest = async (guideId, decision) => {
    try {
      await axios.put(`${API_BASE_URL}/admin/guide-requests/${guideId}`, {
        status: decision,
        note: noteByGuide[guideId] || ''
      });
      toast.success(`Guide ${decision}`);
      fetchRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to review request');
    }
  };

  return (
    <section className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Guide Requests</h1>
          <p className="mt-1 text-sm text-slate-600">Admin and super-admin review requests with a 1-hour target.</p>
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-rose-700"
        >
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="all">All</option>
        </select>
      </div>

      {loading ? (
        <div className="flex min-h-[240px] items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-rose-800"></div>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {guides.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              No guide requests found for the selected status.
            </p>
          )}

          {guides.map((guide) => (
            <article key={guide._id} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {guide.firstName} {guide.lastName}
                  </h2>
                  <p className="text-sm text-slate-600">{guide.email}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Requested:{' '}
                    {guide.guideVerificationRequestedAt
                      ? new Date(guide.guideVerificationRequestedAt).toLocaleString()
                      : 'Not requested yet'}
                  </p>
                  {guide.guideVerificationNote && (
                    <p className="mt-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700">
                      User note: {guide.guideVerificationNote}
                    </p>
                  )}
                </div>

                <div className="min-w-[280px] space-y-2">
                  <textarea
                    rows={3}
                    value={noteByGuide[guide._id] || ''}
                    onChange={(event) =>
                      setNoteByGuide((prev) => ({
                        ...prev,
                        [guide._id]: event.target.value
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-rose-700"
                    placeholder="Optional admin note..."
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => reviewRequest(guide._id, 'approved')}
                      className="flex-1 rounded-xl bg-emerald-700 px-3 py-2 text-sm font-bold text-white hover:bg-emerald-800"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewRequest(guide._id, 'rejected')}
                      className="flex-1 rounded-xl bg-rose-700 px-3 py-2 text-sm font-bold text-white hover:bg-rose-800"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default GuideRequests;
