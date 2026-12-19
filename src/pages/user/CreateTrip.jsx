import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const initialData = {
  destination: '',
  startDate: '',
  endDate: '',
  numberOfTravelers: 1,
  budget: '',
  accommodationType: 'hotel',
  transportation: 'flight',
  notes: ''
};

const CreateTrip = () => {
  const [form, setForm] = useState(initialData);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/destinations`, { params: { limit: 50 } });
        setDestinations(res.data.destinations || []);
      } catch {
        setDestinations([]);
      }
    };
    loadDestinations();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (![...params.keys()].length) return;

    setForm((prev) => ({
      ...prev,
      destination: params.get('destination') || prev.destination,
      startDate: params.get('startDate') || prev.startDate,
      endDate: params.get('endDate') || prev.endDate,
      numberOfTravelers: Number(params.get('travelers') || prev.numberOfTravelers || 1),
      budget: params.get('budget') || prev.budget,
      accommodationType: params.get('accommodationType') || prev.accommodationType,
      transportation: params.get('transportation') || prev.transportation,
      notes: params.get('notes') || prev.notes
    }));
  }, [location.search]);

  const destinationOptions = useMemo(() => {
    const options = destinations.map((destination) => ({
      value: destination.name,
      label: `${destination.name}, ${destination.country}`
    }));

    if (form.destination && !options.some((option) => option.value === form.destination)) {
      return [{ value: form.destination, label: form.destination }, ...options];
    }

    return options;
  }, [destinations, form.destination]);

  const submit = async (event) => {
    event.preventDefault();
    if (new Date(form.endDate) <= new Date(form.startDate)) {
      toast.error('End date must be after start date');
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/trips`, {
        ...form,
        budget: Number(form.budget)
      });
      toast.success('Trip created');
      navigate('/traveler/trips');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not create trip');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-black text-slate-900">Create Trip</h1>
      <p className="mt-2 text-sm text-slate-600">Build your itinerary with dates, budget, and travel preferences.</p>

      <form className="mt-6 space-y-4" onSubmit={submit}>
        <div>
          <label htmlFor="destination" className="mb-1 block text-sm font-semibold text-slate-700">
            Destination
          </label>
          <select
            id="destination"
            value={form.destination}
            onChange={(event) => setForm((prev) => ({ ...prev, destination: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
            required
          >
            <option value="">Select destination</option>
            {destinationOptions.map((destination) => (
              <option key={`${destination.value}-${destination.label}`} value={destination.value}>
                {destination.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="startDate" className="mb-1 block text-sm font-semibold text-slate-700">
              Start Date
            </label>
            <input
              id="startDate"
              type="date"
              value={form.startDate}
              onChange={(event) => setForm((prev) => ({ ...prev, startDate: event.target.value }))}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
              required
            />
          </div>
          <div>
            <label htmlFor="endDate" className="mb-1 block text-sm font-semibold text-slate-700">
              End Date
            </label>
            <input
              id="endDate"
              type="date"
              value={form.endDate}
              onChange={(event) => setForm((prev) => ({ ...prev, endDate: event.target.value }))}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="travelers" className="mb-1 block text-sm font-semibold text-slate-700">
              Travelers
            </label>
            <input
              id="travelers"
              type="number"
              min={1}
              value={form.numberOfTravelers}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, numberOfTravelers: Number(event.target.value || 1) }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
              required
            />
          </div>
          <div>
            <label htmlFor="budget" className="mb-1 block text-sm font-semibold text-slate-700">
              Budget
            </label>
            <input
              id="budget"
              type="number"
              min={0}
              value={form.budget}
              onChange={(event) => setForm((prev) => ({ ...prev, budget: event.target.value }))}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="accommodation" className="mb-1 block text-sm font-semibold text-slate-700">
              Accommodation
            </label>
            <select
              id="accommodation"
              value={form.accommodationType}
              onChange={(event) => setForm((prev) => ({ ...prev, accommodationType: event.target.value }))}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
            >
              <option value="hotel">Hotel</option>
              <option value="hostel">Hostel</option>
              <option value="airbnb">Airbnb</option>
              <option value="resort">Resort</option>
              <option value="camping">Camping</option>
            </select>
          </div>
          <div>
            <label htmlFor="transportation" className="mb-1 block text-sm font-semibold text-slate-700">
              Transportation
            </label>
            <select
              id="transportation"
              value={form.transportation}
              onChange={(event) => setForm((prev) => ({ ...prev, transportation: event.target.value }))}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
            >
              <option value="flight">Flight</option>
              <option value="train">Train</option>
              <option value="bus">Bus</option>
              <option value="car">Car</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="mb-1 block text-sm font-semibold text-slate-700">
            Notes
          </label>
          <textarea
            id="notes"
            rows={4}
            value={form.notes}
            onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700"
            placeholder="Special plans or reminders..."
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating...' : 'Create Trip'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/traveler/trips')}
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreateTrip;
