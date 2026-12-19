import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const TransportationDetail = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/vehicles/${id}`);
        setVehicle(res.data.vehicle || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">Vehicle not found.</p>
        <Link to="/transportation" className="mt-3 inline-block font-semibold text-green-700">
          Back to transportation
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <img src={vehicle.image} alt={vehicle.name} className="h-72 w-full rounded-2xl object-cover" />
      <h1 className="mt-5 text-3xl font-black text-slate-900">{vehicle.name}</h1>
      <p className="mt-2 text-sm text-slate-600">
        {vehicle.company} | {vehicle.location} | ${vehicle.price}/day
      </p>
      <p className="mt-4 text-slate-700">
        Type: {vehicle.type} | Transmission: {vehicle.transmission} | Fuel: {vehicle.fuel}
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-4">
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Seats: {vehicle.seats}</div>
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Bags: {vehicle.bags}</div>
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Mileage: {vehicle.mileage || 'N/A'}</div>
        <div className="rounded-xl bg-slate-100 p-3 text-sm">Rating: {vehicle.rating}</div>
      </div>

      {vehicle.features?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {vehicle.features.map((feature) => (
            <span key={feature} className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-900">
              {feature}
            </span>
          ))}
        </div>
      )}
    </section>
  );
};

export default TransportationDetail;
