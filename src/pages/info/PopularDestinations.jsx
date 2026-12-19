import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faMapMarkerAlt, faSearch, faStar } from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const PopularDestinations = () => {
  const [loading, setLoading] = useState(true);
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/destinations`, { params: { limit: 60 } });
        const ranked = [...(res.data.destinations || [])].sort((a, b) => (b.rating || 0) - (a.rating || 0));
        setDestinations(ranked);
      } catch {
        setDestinations([]);
      } finally {
        setLoading(false);
      }
    };
    loadDestinations();
  }, []);

  const filteredDestinations = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return destinations;
    return destinations.filter((destination) => {
      const name = String(destination.name || '').toLowerCase();
      const country = String(destination.country || '').toLowerCase();
      return name.includes(query) || country.includes(query);
    });
  }, [destinations, search]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-cyan-900 to-teal-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Destinations</p>
          <h1 className="mt-2 text-4xl font-black">Popular Destinations</h1>
          <p className="mt-3 text-sm text-cyan-100">Top ranked places based on traveler demand, quality ratings, and curation.</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 transform text-slate-400" />
            <input
              type="text"
              placeholder="Search destinations by name or country..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="input pl-10"
            />
          </div>
        </section>

        {loading ? (
          <div className="flex min-h-[220px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-cyan-800"></div>
          </div>
        ) : (
          <section className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((destination, index) => (
              <Link
                key={destination._id}
                to={`/destinations/${destination._id}`}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-52">
                  {destination.coverImage?.url ? (
                    <img src={destination.coverImage.url} alt={destination.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-200">
                      <FontAwesomeIcon icon={faGlobe} className="text-4xl text-slate-400" />
                    </div>
                  )}
                  {index < 3 && (
                    <span className="absolute left-3 top-3 rounded-full bg-amber-300 px-2 py-1 text-xs font-bold text-amber-950">
                      Top {index + 1}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-extrabold text-slate-900">{destination.name}</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2 text-cyan-800" />
                    {destination.country}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {destination.shortDescription || destination.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>
                      <FontAwesomeIcon icon={faStar} className="mr-1 text-amber-500" />
                      {destination.rating || 0}
                    </span>
                    <span>{destination.averageCost ? `$${destination.averageCost}` : 'Budget varies'}</span>
                  </div>
                </div>
              </Link>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default PopularDestinations;
