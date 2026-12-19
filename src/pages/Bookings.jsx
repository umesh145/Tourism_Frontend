import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendar,
  faCar,
  faChevronLeft,
  faChevronRight,
  faCheck,
  faClock,
  faEye,
  faFilter,
  faHiking,
  faHotel,
  faMapMarkerAlt,
  faPlane,
  faSpinner,
  faTimes,
  faUsers,
  faUtensils
} from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const PAGE_SIZE = 6;

const Bookings = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      fetchBookings();
    } else if (!authLoading && !isAuthenticated) {
      setLoading(false);
      setError('Please login to view your bookings');
    }
  }, [isAuthenticated, authLoading]);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const [tripRes, destinationRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/trips`),
        axios.get(`${API_BASE_URL}/destinations`, { params: { limit: 500 } })
      ]);

      const trips = tripRes.data.trips || [];
      const destinations = destinationRes.data.destinations || [];
      const destinationMap = {};
      destinations.forEach((destination) => {
        if (destination?.name) {
          destinationMap[destination.name] = destination;
        }
      });

      const transformedBookings = trips.map((trip) => {
        const destinationInfo = destinationMap[trip.destination];
        const destinationImage =
          trip.images?.[0]?.url ||
          destinationInfo?.coverImage?.url ||
          destinationInfo?.images?.[0]?.url ||
          '/tourism.svg';

        const destinationLocation = destinationInfo?.country
          ? `${trip.destination}, ${destinationInfo.country}`
          : trip.destination;

        return {
          id: trip._id,
          type: mapAccommodationType(trip.accommodationType),
          name: trip.destination || 'Unknown Destination',
          location: destinationLocation || 'Unknown',
          image: destinationImage,
          checkIn: trip.startDate,
          checkOut: trip.endDate,
          guests: trip.numberOfTravelers,
          totalPrice: trip.budget,
          status: trip.status,
          bookingDate: trip.createdAt || trip.startDate,
          confirmationNumber: `TRP-${trip._id.substring(0, 8).toUpperCase()}`,
          details: {
            accommodationType: trip.accommodationType,
            transportation: trip.transportation,
            activities: trip.activities,
            notes: trip.notes
          }
        };
      });

      setBookings(transformedBookings);
      setError(null);
    } catch (err) {
      setError('Failed to load bookings');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const mapAccommodationType = (type) => {
    const typeMap = {
      hotel: 'hotel',
      hostel: 'hotel',
      airbnb: 'hotel',
      resort: 'hotel',
      camping: 'activity'
    };
    return typeMap[type] || 'hotel';
  };

  const filteredBookings = useMemo(() => {
    const list = [...bookings];
    let filtered = list;

    if (statusFilter !== 'all') {
      filtered = filtered.filter((booking) => booking.status === statusFilter);
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter((booking) => booking.type === typeFilter);
    }

    switch (sortBy) {
      case 'date-asc':
        filtered.sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn));
        break;
      case 'date-desc':
        filtered.sort((a, b) => new Date(b.checkIn) - new Date(a.checkIn));
        break;
      case 'price-asc':
        filtered.sort((a, b) => a.totalPrice - b.totalPrice);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.totalPrice - a.totalPrice);
        break;
      default:
        break;
    }

    return filtered;
  }, [bookings, statusFilter, typeFilter, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, typeFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredBookings.length / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageBookings = filteredBookings.slice(startIndex, startIndex + PAGE_SIZE);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const getTypeIcon = (type) => {
    const icons = {
      hotel: faHotel,
      flight: faPlane,
      activity: faHiking,
      restaurant: faUtensils,
      transportation: faCar
    };
    return icons[type] || faCalendar;
  };

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      confirmed: faCheck,
      pending: faSpinner,
      completed: faCheck,
      cancelled: faTimes
    };
    return icons[status] || faClock;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await axios.put(`${API_BASE_URL}/trips/${bookingId}`, { status: 'cancelled' });
      setBookings((prev) =>
        prev.map((booking) => (booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking))
      );
      toast.success('Booking cancelled');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not cancel booking');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="mb-4 text-xl text-red-600">{error}</p>
          <button onClick={fetchBookings} className="text-blue-600 hover:underline">
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">My Bookings</h1>
          <p className="mt-2 text-gray-600">Manage and track all your travel reservations</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="hotel">Hotels</option>
                  <option value="flight">Flights</option>
                  <option value="activity">Activities</option>
                  <option value="transportation">Transportation</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="date-desc">Date (Newest)</option>
                  <option value="date-asc">Date (Oldest)</option>
                  <option value="price-desc">Price (High to Low)</option>
                  <option value="price-asc">Price (Low to High)</option>
                </select>
              </div>
            </div>

            <div className="text-gray-600">
              {filteredBookings.length} booking{filteredBookings.length !== 1 ? 's' : ''} found
            </div>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="rounded-lg bg-white p-12 text-center shadow-sm">
            <FontAwesomeIcon icon={faCalendar} className="mb-4 text-6xl text-gray-300" />
            <h3 className="mb-2 text-xl font-semibold text-gray-600">No bookings found</h3>
            <p className="mb-6 text-gray-500">Start planning your next adventure!</p>
            <Link
              to="/destinations"
              className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Destinations
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {pageBookings.map((booking) => (
                <div key={booking.id} className="overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-md">
                  <div className="flex flex-col md:flex-row">
                    <div className="h-48 flex-shrink-0 md:h-auto md:w-48">
                      <img src={booking.image} alt={booking.name} className="h-full w-full object-cover" />
                    </div>

                    <div className="flex-1 p-6">
                      <div className="flex flex-col items-start justify-between gap-4 md:flex-row">
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <FontAwesomeIcon icon={getTypeIcon(booking.type)} className="text-blue-600" />
                            <span className="text-sm capitalize text-gray-500">{booking.type}</span>
                          </div>

                          <h3 className="mb-2 text-xl font-semibold text-gray-800">{booking.name}</h3>

                          <div className="mb-2 flex items-center gap-2 text-gray-600">
                            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-gray-400" />
                            <span>{booking.location}</span>
                          </div>

                          <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <FontAwesomeIcon icon={faCalendar} />
                              <span>{formatDate(booking.checkIn)}</span>
                              {booking.checkIn !== booking.checkOut && <span> - {formatDate(booking.checkOut)}</span>}
                            </div>
                            <div className="flex items-center gap-1">
                              <FontAwesomeIcon icon={faUsers} />
                              <span>{booking.guests} guest{booking.guests > 1 ? 's' : ''}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(booking.status)}`}>
                              <FontAwesomeIcon icon={getStatusIcon(booking.status)} className="mr-1" />
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                            <span className="text-sm text-gray-500">Conf: {booking.confirmationNumber}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-2xl font-bold text-gray-800">
                            {booking.totalPrice > 0 ? `$${booking.totalPrice}` : 'Free'}
                          </p>
                          <p className="mb-4 text-sm text-gray-500">Booked on {formatDate(booking.bookingDate)}</p>

                          <div className="flex flex-col gap-2">
                            <Link
                              to="/traveler/trips"
                              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                            >
                              <FontAwesomeIcon icon={faEye} />
                              View Details
                            </Link>

                            {booking.status === 'confirmed' && (
                              <button
                                onClick={() => handleCancelBooking(booking.id)}
                                className="flex items-center justify-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-red-600 transition hover:bg-red-200"
                              >
                                <FontAwesomeIcon icon={faTimes} />
                                Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-gray-200 pt-4">
                        <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                          <div>
                            <p className="text-gray-500">Accommodation</p>
                            <p className="font-medium capitalize">{booking.details.accommodationType || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Transportation</p>
                            <p className="font-medium capitalize">{booking.details.transportation || 'N/A'}</p>
                          </div>
                          <div className="md:col-span-2">
                            <p className="text-gray-500">Activities</p>
                            <p className="font-medium">
                              {booking.details.activities && booking.details.activities.length > 0
                                ? booking.details.activities.join(', ')
                                : 'None'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredBookings.length > PAGE_SIZE && (
              <div className="mt-5 flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-600">
                  Showing {startIndex + 1}-{Math.min(startIndex + PAGE_SIZE, filteredBookings.length)} of {filteredBookings.length}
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
      </div>
    </div>
  );
};

export default Bookings;
