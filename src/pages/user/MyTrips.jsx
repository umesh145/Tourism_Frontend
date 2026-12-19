import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faChevronLeft, faChevronRight, faPen, faTrash } from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const PAGE_SIZE = 9;

const statusTone = {
  pending: 'bg-amber-100 text-amber-900',
  confirmed: 'bg-emerald-100 text-emerald-900',
  cancelled: 'bg-rose-100 text-rose-900',
  completed: 'bg-cyan-100 text-cyan-900'
};

const emptyEditForm = {
  destination: '',
  startDate: '',
  endDate: '',
  numberOfTravelers: 1,
  budget: '',
  accommodationType: 'hotel',
  transportation: 'flight',
  notes: ''
};

const toDateInputValue = (value) => {
  if (!value) return '';
  return new Date(value).toISOString().split('T')[0];
};

const MyTrips = () => {
  const [loading, setLoading] = useState(true);
  const [trips, setTrips] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [editingTripId, setEditingTripId] = useState('');
  const [editForm, setEditForm] = useState(emptyEditForm);
  const [saving, setSaving] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const [tripRes, destinationRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/trips`),
        axios.get(`${API_BASE_URL}/destinations`, { params: { limit: 500 } })
      ]);
      setTrips(tripRes.data.trips || []);
      setDestinations(destinationRes.data.destinations || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load trips');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const destinationOptions = useMemo(() => {
    const options = destinations.map((destination) => ({
      value: destination.name,
      label: `${destination.name}, ${destination.country}`
    }));

    if (editForm.destination && !options.some((option) => option.value === editForm.destination)) {
      return [{ value: editForm.destination, label: editForm.destination }, ...options];
    }

    return options;
  }, [destinations, editForm.destination]);

  const totalPages = Math.max(1, Math.ceil(trips.length / PAGE_SIZE));
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const pageTrips = trips.slice(pageStart, pageStart + PAGE_SIZE);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startEdit = (trip) => {
    setEditingTripId(trip._id);
    setEditForm({
      destination: trip.destination || '',
      startDate: toDateInputValue(trip.startDate),
      endDate: toDateInputValue(trip.endDate),
      numberOfTravelers: trip.numberOfTravelers || 1,
      budget: trip.budget ?? '',
      accommodationType: trip.accommodationType || 'hotel',
      transportation: trip.transportation || 'flight',
      notes: trip.notes || ''
    });
  };

  const resetEdit = () => {
    setEditingTripId('');
    setEditForm(emptyEditForm);
  };

  const saveEdit = async (event) => {
    event.preventDefault();
    if (!editingTripId) return;

    if (new Date(editForm.endDate) <= new Date(editForm.startDate)) {
      toast.error('End date must be after start date');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...editForm,
        numberOfTravelers: Number(editForm.numberOfTravelers || 1),
        budget: Number(editForm.budget || 0)
      };

      const res = await axios.put(`${API_BASE_URL}/trips/${editingTripId}`, payload);
      const updatedTrip = res.data.trip;

      setTrips((prev) => prev.map((trip) => (trip._id === editingTripId ? updatedTrip : trip)));
      toast.success('Trip updated successfully');
      resetEdit();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update trip');
    } finally {
      setSaving(false);
    }
  };

  const removeTrip = async (tripId) => {
    if (!window.confirm('Are you sure you want to delete this trip?')) return;

    try {
      await axios.delete(`${API_BASE_URL}/trips/${tripId}`);
      setTrips((prev) => prev.filter((trip) => trip._id !== tripId));
      toast.success('Trip deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete trip');
    }
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-black text-slate-900">My Trips</h1>
        <Link
          to="/traveler/trips/new"
          className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800"
        >
          Create Trip
        </Link>
      </div>

      {loading ? (
        <div className="flex min-h-[220px] items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-teal-700"></div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pageTrips.map((trip) => (
              <article key={trip._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-slate-900">{trip.destination || 'Unknown Destination'}</h2>
                  <span className={`rounded-full px-2 py-1 text-xs font-bold ${statusTone[trip.status] || 'bg-slate-100 text-slate-700'}`}>
                    {trip.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  <FontAwesomeIcon icon={faCalendar} className="mr-2" />
                  {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Travelers: {trip.numberOfTravelers} | Budget: ${trip.budget}
                </p>
                {trip.notes && <p className="mt-2 text-sm text-slate-500">{trip.notes}</p>}

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(trip)}
                    className="rounded-xl border border-cyan-300 px-3 py-2 text-xs font-bold text-cyan-800 hover:bg-cyan-50"
                  >
                    <FontAwesomeIcon icon={faPen} className="mr-1" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeTrip(trip._id)}
                    className="rounded-xl border border-rose-300 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-50"
                  >
                    <FontAwesomeIcon icon={faTrash} className="mr-1" />
                    Delete
                  </button>
                </div>
              </article>
            ))}

            {trips.length === 0 && (
              <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                No trips found yet. Create your first trip.
              </p>
            )}
          </div>

          {trips.length > PAGE_SIZE && (
            <div className="mt-5 flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-600">
                Showing {pageStart + 1}-{Math.min(pageStart + PAGE_SIZE, trips.length)} of {trips.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <span className="text-xs font-bold text-slate-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {editingTripId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-slate-900">Edit Trip</h2>
            <p className="mt-1 text-sm text-slate-600">Update your trip plan details.</p>

            <form className="mt-5 space-y-4" onSubmit={saveEdit}>
              <div>
                <label className="label">Destination</label>
                <select
                  value={editForm.destination}
                  onChange={(event) => setEditForm((prev) => ({ ...prev, destination: event.target.value }))}
                  className="input"
                  required
                >
                  <option value="">Select destination</option>
                  {destinationOptions.map((option) => (
                    <option key={`${option.value}-${option.label}`} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Start Date</label>
                  <input
                    type="date"
                    value={editForm.startDate}
                    onChange={(event) => setEditForm((prev) => ({ ...prev, startDate: event.target.value }))}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="label">End Date</label>
                  <input
                    type="date"
                    value={editForm.endDate}
                    onChange={(event) => setEditForm((prev) => ({ ...prev, endDate: event.target.value }))}
                    className="input"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Travelers</label>
                  <input
                    type="number"
                    min={1}
                    value={editForm.numberOfTravelers}
                    onChange={(event) =>
                      setEditForm((prev) => ({ ...prev, numberOfTravelers: Number(event.target.value || 1) }))
                    }
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="label">Budget</label>
                  <input
                    type="number"
                    min={0}
                    value={editForm.budget}
                    onChange={(event) => setEditForm((prev) => ({ ...prev, budget: event.target.value }))}
                    className="input"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Accommodation</label>
                  <select
                    value={editForm.accommodationType}
                    onChange={(event) => setEditForm((prev) => ({ ...prev, accommodationType: event.target.value }))}
                    className="input"
                  >
                    <option value="hotel">Hotel</option>
                    <option value="hostel">Hostel</option>
                    <option value="airbnb">Airbnb</option>
                    <option value="resort">Resort</option>
                    <option value="camping">Camping</option>
                  </select>
                </div>
                <div>
                  <label className="label">Transportation</label>
                  <select
                    value={editForm.transportation}
                    onChange={(event) => setEditForm((prev) => ({ ...prev, transportation: event.target.value }))}
                    className="input"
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
                <label className="label">Notes</label>
                <textarea
                  rows={4}
                  value={editForm.notes}
                  onChange={(event) => setEditForm((prev) => ({ ...prev, notes: event.target.value }))}
                  className="input resize-none"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={resetEdit}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyTrips;
