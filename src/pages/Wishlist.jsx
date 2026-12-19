import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'tourism_wishlist_items';

const Wishlist = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setItems([]);
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      setItems(Array.isArray(parsed) ? parsed : []);
    } catch {
      setItems([]);
    }
  }, []);

  const removeItem = (itemId) => {
    const updated = items.filter((item) => (item._id || item.id) !== itemId);
    setItems(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <section className="mx-auto max-w-6xl">
      <div className="rounded-3xl bg-gradient-to-r from-pink-700 to-rose-700 p-8 text-white shadow-xl">
        <h1 className="text-3xl font-black">Wishlist</h1>
        <p className="mt-2 text-sm text-white/90">Save your favorite destinations and travel services.</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const itemId = item._id || item.id;
          return (
            <article key={itemId} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900">{item.name || 'Saved Item'}</h2>
              <p className="mt-1 text-sm text-slate-600">{item.location || item.type || 'Travel item'}</p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => removeItem(itemId)}
                  className="rounded-xl border border-rose-300 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-50"
                >
                  Remove
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {items.length === 0 && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">Wishlist is empty. Start exploring and save favorites.</p>
          <Link
            to="/destinations"
            className="mt-3 inline-block rounded-xl bg-pink-700 px-4 py-2 text-sm font-bold text-white hover:bg-pink-800"
          >
            Explore Destinations
          </Link>
        </div>
      )}
    </section>
  );
};

export default Wishlist;
