import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendar,
  faChevronLeft,
  faChevronRight,
  faMapMarkerAlt,
  faSearch,
  faTrash,
  faUser
} from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const PAGE_SIZE = 10;

const statusColorMap = {
  pending: 'bg-amber-100 text-amber-900',
  confirmed: 'bg-emerald-100 text-emerald-900',
  completed: 'bg-cyan-100 text-cyan-900',
  cancelled: 'bg-rose-100 text-rose-900'
};

const Trips = () => {
  const [trips, setTrips] = useState([]);
  const [destinationsByName, setDestinationsByName] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const [tripRes, destinationRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/admin/trips`),
        axios.get(`${API_BASE_URL}/destinations`, { params: { limit: 500 } })
      ]);

      const allTrips = tripRes.data.trips || [];
      const destinationLookup = {};
      (destinationRes.data.destinations || []).forEach((destination) => {
        if (destination?.name) {
          destinationLookup[destination.name] = destination;
        }
      });

      setTrips(allTrips);
      setDestinationsByName(destinationLookup);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleDelete = async (tripId) => {
    if (!window.confirm('Are you sure you want to delete this trip?')) return;

    try {
      await axios.delete(`${API_BASE_URL}/admin/trips/${tripId}`);
      setTrips((prev) => prev.filter((trip) => trip._id !== tripId));
      toast.success('Trip deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete trip');
    }
  };

  const filteredTrips = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return trips;

    return trips.filter((trip) => {
      const destinationName = String(trip.destination || '').toLowerCase();
      const firstName = String(trip.user?.firstName || '').toLowerCase();
      const lastName = String(trip.user?.lastName || '').toLowerCase();
      const email = String(trip.user?.email || '').toLowerCase();

      return (
        destinationName.includes(normalizedQuery) ||
        firstName.includes(normalizedQuery) ||
        lastName.includes(normalizedQuery) ||
        email.includes(normalizedQuery)
      );
    });
  }, [searchQuery, trips]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredTrips.length / PAGE_SIZE));
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const pageTrips = filteredTrips.slice(pageStart, pageStart + PAGE_SIZE);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manage Trips</h1>
          <p className="mt-2 text-gray-600">View and manage all traveler trip plans</p>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-xl">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 transform text-gray-400" />
            <input
              type="text"
              placeholder="Search by destination, user name, or email..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Destination</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Dates</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {pageTrips.map((trip) => {
                  const destinationName = trip.destination || 'Unknown';
                  const destinationMeta = destinationsByName[destinationName];
                  const country = destinationMeta?.country || 'Destination';

                  return (
                    <tr key={trip._id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white">
                            <FontAwesomeIcon icon={faMapMarkerAlt} />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{destinationName}</div>
                            <div className="text-sm text-gray-500">{country}</div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <FontAwesomeIcon icon={faUser} className="mr-2 text-gray-400" />
                          {trip.user?.firstName} {trip.user?.lastName}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <FontAwesomeIcon icon={faCalendar} className="mr-2 text-gray-400" />
                          {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            statusColorMap[trip.status] || 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {trip.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                        <button
                          onClick={() => handleDelete(trip._id)}
                          className="text-rose-600 transition hover:text-rose-800"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {pageTrips.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-600">
                      No trips found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {filteredTrips.length > PAGE_SIZE && (
            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3">
              <p className="text-xs font-semibold text-slate-600">
                Showing {pageStart + 1}-{Math.min(pageStart + PAGE_SIZE, filteredTrips.length)} of {filteredTrips.length}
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
        </div>
      </div>
    </div>
  );
};

export default Trips;
