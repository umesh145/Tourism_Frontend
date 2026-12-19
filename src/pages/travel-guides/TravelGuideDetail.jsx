import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const TravelGuideDetail = () => {
  const { id } = useParams();
  const [guide, setGuide] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/travel-guides/${id}`);
        setGuide(res.data.guide || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">Guide not found.</p>
        <Link to="/travel-guides" className="mt-3 inline-block font-semibold text-indigo-700">
          Back to guides
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <img src={guide.image} alt={guide.title} className="h-72 w-full rounded-2xl object-cover" />
      <h1 className="mt-5 text-3xl font-black text-slate-900">{guide.title}</h1>
      <p className="mt-2 text-sm text-slate-600">
        By {guide.author} | {new Date(guide.date).toLocaleDateString()} | {guide.readTime}
      </p>
      <p className="mt-4 text-slate-700">{guide.excerpt}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {(guide.tags || []).map((tag) => (
          <span key={tag} className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900">
            {tag}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Likes: {guide.likes} | Comments: {guide.comments}
      </p>
    </section>
  );
};

export default TravelGuideDetail;
