import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/restaurants/${id}`);
        setRestaurant(res.data.restaurant || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">Restaurant not found.</p>
        <Link to="/restaurants" className="mt-3 inline-block font-semibold text-red-700">
          Back to restaurants
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <img src={restaurant.image} alt={restaurant.name} className="h-72 w-full rounded-2xl object-cover" />
      <h1 className="mt-5 text-3xl font-black text-slate-900">{restaurant.name}</h1>
      <p className="mt-2 text-sm text-slate-600">
        {restaurant.location} | {restaurant.cuisine} | {restaurant.priceLevel}
      </p>
      <p className="mt-4 text-slate-700">{restaurant.description}</p>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Hours: {restaurant.hours}</div>
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Rating: {restaurant.rating}</div>
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Reviews: {restaurant.reviews}</div>
      </div>

      {restaurant.specialties?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {restaurant.specialties.map((item) => (
            <span key={item} className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-900">
              {item}
            </span>
          ))}
        </div>
      )}
    </section>
  );
};

export default RestaurantDetail;
