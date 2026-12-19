import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faSearch } from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const TravelTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const loadTips = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/travel-guides`, {
          params: { category: 'tips', sort: 'latest', limit: 30 }
        });
        setTips(res.data.guides || []);
      } catch {
        setTips([]);
      } finally {
        setLoading(false);
      }
    };
    loadTips();
  }, []);

  const filteredTips = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return tips;
    return tips.filter((tip) => {
      const title = String(tip.title || '').toLowerCase();
      const excerpt = String(tip.excerpt || '').toLowerCase();
      return title.includes(query) || excerpt.includes(query);
    });
  }, [tips, search]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-amber-700 via-orange-700 to-red-700 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-100">Destinations</p>
          <h1 className="mt-2 text-4xl font-black">Travel Tips</h1>
          <p className="mt-3 max-w-2xl text-sm text-amber-100">
            Practical travel tips to make your planning safer, smoother, and more cost-efficient.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 transform text-slate-400" />
            <input
              type="text"
              placeholder="Search travel tips..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="input pl-10"
            />
          </div>
        </section>

        {loading ? (
          <div className="flex min-h-[220px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-orange-700"></div>
          </div>
        ) : (
          <section className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTips.map((tip) => (
              <article key={tip._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img src={tip.image || '/tourism.svg'} alt={tip.title} className="h-44 w-full object-cover" />
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-orange-700">
                    <FontAwesomeIcon icon={faLightbulb} className="mr-1" />
                    Travel Tip
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-slate-900">{tip.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{tip.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>{tip.readTime || '5 min read'}</span>
                    <span>{tip.date ? new Date(tip.date).toLocaleDateString() : ''}</span>
                  </div>
                  <Link
                    to={`/travel-guides/${tip._id}`}
                    className="mt-4 inline-block rounded-xl bg-orange-700 px-4 py-2 text-sm font-bold text-white hover:bg-orange-800"
                  >
                    Read Tip
                  </Link>
                </div>
              </article>
            ))}

            {filteredTips.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                No travel tips found for this search.
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default TravelTips;
