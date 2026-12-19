import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const ActivityDetail = () => {
  const { id } = useParams();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/activities/${id}`);
        setActivity(res.data.activity || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">Activity not found.</p>
        <Link to="/activities" className="mt-3 inline-block font-semibold text-orange-700">
          Back to activities
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <img src={activity.image} alt={activity.name} className="h-72 w-full rounded-2xl object-cover" />
      <h1 className="mt-5 text-3xl font-black text-slate-900">{activity.name}</h1>
      <p className="mt-2 text-sm text-slate-600">
        {activity.location} | {activity.category} | ${activity.price}
      </p>
      <p className="mt-4 text-slate-700">{activity.description}</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Duration: {activity.duration}</div>
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Max Group: {activity.maxGroup}</div>
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Rating: {activity.rating}</div>
      </div>
      {activity.highlights?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {activity.highlights.map((highlight) => (
            <span key={highlight} className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-900">
              {highlight}
            </span>
          ))}
        </div>
      )}
    </section>
  );
};

export default ActivityDetail;
