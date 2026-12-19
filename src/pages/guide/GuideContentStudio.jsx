import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import ImageUpload from '../../components/ImageUpload';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const initialForm = {
  title: '',
  excerpt: '',
  image: '',
  readTime: '',
  category: 'destination',
  tags: ''
};

const GuideContentStudio = () => {
  const { user } = useAuth();
  const [guides, setGuides] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingGuideId, setEditingGuideId] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const isApprovedGuide = Boolean(user?.role === 'guide' && user?.isApproved);

  const sortedGuides = useMemo(
    () =>
      [...guides].sort(
        (a, b) => new Date(b.updatedAt || b.createdAt || 0).getTime() - new Date(a.updatedAt || a.createdAt || 0).getTime()
      ),
    [guides]
  );

  const loadMyGuides = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/travel-guides/mine`);
      setGuides(res.data.guides || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load your guides');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyGuides();
  }, []);

  const resetForm = () => {
    setForm(initialForm);
    setEditingGuideId('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.image) {
      toast.error('Please upload a cover image');
      return;
    }

    setSaving(true);

    const payload = {
      title: form.title,
      excerpt: form.excerpt,
      image: form.image,
      readTime: form.readTime,
      category: form.category,
      tags: form.tags
    };

    try {
      if (editingGuideId) {
        await axios.put(`${API_BASE_URL}/travel-guides/${editingGuideId}`, payload);
        toast.success('Guide updated');
      } else {
        await axios.post(`${API_BASE_URL}/travel-guides`, payload);
        toast.success('Guide created');
      }

      resetForm();
      await loadMyGuides();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save guide');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (guide) => {
    setEditingGuideId(guide._id);
    setForm({
      title: guide.title || '',
      excerpt: guide.excerpt || '',
      image: guide.image || '',
      readTime: guide.readTime || '',
      category: guide.category || 'destination',
      tags: Array.isArray(guide.tags) ? guide.tags.join(', ') : ''
    });
  };

  const deleteGuide = async (id) => {
    if (!window.confirm('Delete this guide?')) return;

    try {
      await axios.delete(`${API_BASE_URL}/travel-guides/${id}`);
      toast.success('Guide deleted');
      setGuides((prev) => prev.filter((guide) => guide._id !== id));
      if (editingGuideId === id) {
        resetForm();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete guide');
    }
  };

  return (
    <section className="mx-auto max-w-7xl space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-cyan-900 via-teal-900 to-emerald-800 p-7 text-white shadow-xl">
        <h1 className="text-3xl font-black">Guide Content Studio</h1>
        <p className="mt-2 text-sm text-cyan-100">
          Build destination stories, travel tips, and local insights for travelers.
        </p>
      </div>

      {!isApprovedGuide && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          Your guide account is not approved yet. Submit verification request first to publish content.
          <Link to="/guide/verification" className="ml-2 font-bold underline">
            Open verification center
          </Link>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            {editingGuideId ? 'Edit Guide' : 'Create New Guide'}
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-600">
            Tips: use a short readable title, strong excerpt, and comma-separated tags.
          </p>

          <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
            <input
              type="text"
              value={form.title}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
              placeholder="Guide title"
              required
              disabled={!isApprovedGuide || saving}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-700"
            />
            <textarea
              value={form.excerpt}
              onChange={(event) => setForm((prev) => ({ ...prev, excerpt: event.target.value }))}
              placeholder="Short summary of your guide..."
              rows={4}
              required
              disabled={!isApprovedGuide || saving}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-700"
            />
            <ImageUpload
              value={form.image}
              onChange={(url) => setForm((prev) => ({ ...prev, image: url }))}
              label="Cover Image (Cloudinary)"
              uploadPath="/upload/content-image"
              disabled={!isApprovedGuide || saving}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={form.readTime}
                onChange={(event) => setForm((prev) => ({ ...prev, readTime: event.target.value }))}
                placeholder="Read time (e.g., 7 min read)"
                required
                disabled={!isApprovedGuide || saving}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-700"
              />
              <select
                value={form.category}
                onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                disabled={!isApprovedGuide || saving}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-700"
              >
                <option value="destination">Destination</option>
                <option value="tips">Travel Tips</option>
                <option value="food">Food & Cuisine</option>
                <option value="adventure">Adventure</option>
              </select>
            </div>

            <input
              type="text"
              value={form.tags}
              onChange={(event) => setForm((prev) => ({ ...prev, tags: event.target.value }))}
              placeholder="Tags (comma separated)"
              disabled={!isApprovedGuide || saving}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-700"
            />

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={!isApprovedGuide || saving}
                className="flex-1 rounded-xl bg-cyan-800 px-4 py-3 text-sm font-bold text-white hover:bg-cyan-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : editingGuideId ? 'Update Guide' : 'Publish Guide'}
              </button>
              {editingGuideId && (
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={saving}
                  className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-3">
          <h2 className="text-xl font-extrabold text-slate-900">My Published Guides</h2>
          <p className="mt-1 text-sm text-slate-600">Manage all guides you created.</p>

          {loading ? (
            <div className="flex min-h-[240px] items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-cyan-700"></div>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {sortedGuides.length === 0 && (
                <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  No guides created yet.
                </p>
              )}

              {sortedGuides.map((guide) => (
                <article key={guide._id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-bold text-slate-900">{guide.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{guide.excerpt}</p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-cyan-700">
                        {guide.category} | {guide.readTime}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(guide)}
                        className="rounded-xl border border-cyan-300 px-3 py-2 text-xs font-bold text-cyan-800 hover:bg-cyan-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteGuide(guide._id)}
                        className="rounded-xl border border-rose-300 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GuideContentStudio;
