import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlane,
  faPlaneDeparture,
  faPlaneArrival,
  faCalendar,
  faUsers,
  faSearch,
  faFilter,
  faSort,
  faClock,
  faSuitcase,
  faWifi,
  faUtensils,
  faExchangeAlt,
  faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';

const Flights = () => {
  const [tripType, setTripType] = useState('roundtrip');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('economy');
  const [flights, setFlights] = useState([]);
  const [searched, setSearched] = useState(false);
  const [sortBy, setSortBy] = useState('price');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [stops, setStops] = useState('any');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!from || !to || !departureDate) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/flights`, {
        params: { from, to }
      });
      setFlights(res.data.flights);
      setSearched(true);
    } catch (error) {
      console.error('Error fetching flights:', error);
      toast.error('Failed to fetch flights. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const swapLocations = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const filteredFlights = flights
    .filter(flight => {
      if (stops !== 'any') {
        if (stops === 'nonstop' && flight.stops !== 0) return false;
        if (stops === '1stop' && flight.stops !== 1) return false;
      }
      if (flight.price < priceRange[0] || flight.price > priceRange[1]) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'duration':
          return a.duration.localeCompare(b.duration);
        case 'departure':
          return a.departureTime.localeCompare(b.departureTime);
        default:
          return 0;
      }
    });

  const getAmenityIcon = (amenity) => {
    const icons = {
      wifi: faWifi,
      meals: faUtensils,
      entertainment: faSuitcase,
      lounge: faSuitcase
    };
    return icons[amenity] || faSuitcase;
  };

  const getFlightId = (flight) => flight?._id || flight?.id;

  const handleSelectFlight = (flight) => {
    const startDate = departureDate;
    let endDate = returnDate;

    if (!endDate && startDate) {
      const fallback = new Date(startDate);
      fallback.setDate(fallback.getDate() + 1);
      endDate = fallback.toISOString().split('T')[0];
    }

    const query = new URLSearchParams({
      destination: to || flight.to || '',
      startDate: startDate || '',
      endDate: endDate || '',
      travelers: String(passengers),
      accommodationType: 'hotel',
      transportation: 'flight',
      budget: String((flight.price || 0) * passengers),
      notes: `Flight selected: ${flight.airline} ${flight.flightNumber} (${flight.from} -> ${flight.to})`
    });

    navigate(`/traveler/trips/new?${query.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Flight</h1>
          <p className="text-xl mb-8">Search and compare flights from hundreds of airlines</p>
          
          {/* Search Form */}
          <div className="bg-white rounded-lg p-6 shadow-lg max-w-6xl">
            {/* Trip Type */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setTripType('roundtrip')}
                className={`px-4 py-2 rounded-lg transition ${
                  tripType === 'roundtrip'
                    ? 'bg-sky-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Round Trip
              </button>
              <button
                onClick={() => setTripType('oneway')}
                className={`px-4 py-2 rounded-lg transition ${
                  tripType === 'oneway'
                    ? 'bg-sky-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                One Way
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* From */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faPlaneDeparture} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City or Airport"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-gray-800"
                  />
                </div>
              </div>

              {/* Swap Button */}
              <div className="hidden lg:flex items-end justify-center pb-3">
                <button
                  onClick={swapLocations}
                  className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
                >
                  <FontAwesomeIcon icon={faExchangeAlt} className="text-gray-600" />
                </button>
              </div>

              {/* To */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faPlaneArrival} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City or Airport"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-gray-800"
                  />
                </div>
              </div>

              {/* Departure Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Departure</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-gray-800"
                  />
                </div>
              </div>

              {/* Return Date */}
              {tripType === 'roundtrip' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Return</label>
                  <div className="relative">
                    <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-gray-800"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {/* Passengers */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faUsers} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-gray-800"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cabin Class */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cabin Class</label>
                <select
                  value={cabinClass}
                  onChange={(e) => setCabinClass(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-gray-800"
                >
                  <option value="economy">Economy</option>
                  <option value="premium">Premium Economy</option>
                  <option value="business">Business</option>
                  <option value="first">First Class</option>
                </select>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button
                  onClick={handleSearch}
                  className="w-full bg-sky-600 text-white py-3 rounded-lg font-semibold hover:bg-sky-700 transition flex items-center justify-center gap-2"
                >
                  <FontAwesomeIcon icon={faSearch} />
                  Search Flights
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {searched && (
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {filteredFlights.length} flights found
              </h2>
              <p className="text-gray-600">
                {from} → {to} • {departureDate}
                {returnDate && ` - ${returnDate}`}
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                <FontAwesomeIcon icon={faFilter} />
                Filters
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="price">Sort by Price</option>
                <option value="duration">Sort by Duration</option>
                <option value="departure">Sort by Departure</option>
              </select>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white rounded-lg p-6 shadow-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                </div>

                {/* Stops */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stops</label>
                  <div className="flex gap-2">
                    {['any', 'nonstop', '1stop'].map((option) => (
                      <button
                        key={option}
                        onClick={() => setStops(option)}
                        className={`px-4 py-2 rounded-lg transition ${
                          stops === option
                            ? 'bg-sky-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {option === 'any' ? 'Any' : option === 'nonstop' ? 'Nonstop' : '1 Stop'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Flight Cards */}
          <div className="space-y-4">
            {filteredFlights.map((flight) => (
              <div key={getFlightId(flight)} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Airline Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center">
                      <FontAwesomeIcon icon={faPlane} className="text-sky-600 text-xl" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{flight.airline}</p>
                      <p className="text-sm text-gray-500">{flight.flightNumber} • {flight.aircraft}</p>
                    </div>
                  </div>

                  {/* Flight Details */}
                  <div className="flex-1 grid grid-cols-3 gap-4 items-center">
                    {/* Departure */}
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-800">{flight.departureTime}</p>
                      <p className="text-sm text-gray-500">{flight.from}</p>
                    </div>

                    {/* Duration & Stops */}
                    <div className="text-center">
                      <p className="text-sm text-gray-500">{flight.duration}</p>
                      <div className="relative my-2">
                        <div className="border-t-2 border-gray-300 border-dashed"></div>
                        <FontAwesomeIcon icon={faPlane} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-sky-600" />
                      </div>
                      <p className="text-sm text-gray-500">
                        {flight.stops === 0 ? 'Nonstop' : `${flight.stops} stop (${flight.stopCity})`}
                      </p>
                    </div>

                    {/* Arrival */}
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-800">{flight.arrivalTime}</p>
                      <p className="text-sm text-gray-500">{flight.to}</p>
                    </div>
                  </div>

                  {/* Price & Book */}
                  <div className="text-center lg:text-right">
                    <p className="text-3xl font-bold text-sky-600">${flight.price}</p>
                    <p className="text-sm text-gray-500 mb-2">per person</p>
                    <button
                      onClick={() => handleSelectFlight(flight)}
                      className="bg-sky-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-700 transition"
                    >
                      Plan Trip
                    </button>
                  </div>
                </div>

                {/* Amenities & Baggage */}
                <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FontAwesomeIcon icon={faSuitcase} />
                    <span>{flight.baggage || 'Standard baggage policy'}</span>
                  </div>
                  {(flight.amenities || []).map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-sm text-gray-600">
                      <FontAwesomeIcon icon={getAmenityIcon(amenity)} />
                      <span className="capitalize">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredFlights.length === 0 && (
            <div className="text-center py-12">
              <FontAwesomeIcon icon={faPlane} className="text-6xl text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No flights found</h3>
              <p className="text-gray-500">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      )}

      {/* Initial State */}
      {!searched && (
        <div className="container mx-auto px-4 py-16 text-center">
          <FontAwesomeIcon icon={faPlane} className="text-6xl text-gray-300 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">Search for flights</h2>
          <p className="text-gray-500">Enter your travel details to find the best flight deals</p>
        </div>
      )}
    </div>
  );
};

export default Flights;
