import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCar,
  faStar,
  faMapMarkerAlt,
  faClock,
  faUsers,
  faSearch,
  faFilter,
  faSort,
  faHeart,
  faCalendar,
  faDollarSign,
  faGasPump,
  faCog,
  faSnowflake,
  faSuitcase,
  faPlane,
  faShuttleVan,
  faTaxi,
  faMotorcycle
} from '@fortawesome/free-solid-svg-icons';
import { faHeart as faRegHeart } from '@fortawesome/free-regular-svg-icons';

const Transportation = () => {
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [vehicleType, setVehicleType] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [transmission, setTransmission] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/vehicles`);
      setVehicles(res.data.vehicles);
      setFilteredVehicles(res.data.vehicles);
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = vehicles;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(vehicle =>
        vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Vehicle type filter
    if (vehicleType !== 'all') {
      filtered = filtered.filter(vehicle => vehicle.type === vehicleType);
    }

    // Price filter
    filtered = filtered.filter(vehicle =>
      vehicle.price >= priceRange[0] && vehicle.price <= priceRange[1]
    );

    // Transmission filter
    if (transmission !== 'all') {
      filtered = filtered.filter(vehicle => vehicle.transmission === transmission);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        // recommended - keep original order
        break;
    }

    setFilteredVehicles(filtered);
  }, [searchTerm, vehicleType, priceRange, transmission, sortBy, vehicles]);

  const toggleWishlist = (vehicleId) => {
    setWishlist(prev =>
      prev.includes(vehicleId)
        ? prev.filter(id => id !== vehicleId)
        : [...prev, vehicleId]
    );
  };

  const getVehicleId = (vehicle) => vehicle?._id || vehicle?.id;

  const getVehicleIcon = (type) => {
    const icons = {
      car: faCar,
      van: faShuttleVan,
      motorcycle: faMotorcycle,
      transfer: faTaxi
    };
    return icons[type] || faCar;
  };

  const vehicleTypes = [
    { id: 'all', name: 'All', icon: faCar },
    { id: 'car', name: 'Cars', icon: faCar },
    { id: 'van', name: 'Vans', icon: faShuttleVan },
    { id: 'motorcycle', name: 'Motorcycles', icon: faMotorcycle },
    { id: 'transfer', name: 'Transfers', icon: faTaxi }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-teal-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Rent a Vehicle</h1>
          <p className="text-xl mb-8">Find the perfect car, van, or motorcycle for your trip</p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg p-4 shadow-lg max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Pickup Location */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Location</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City or Airport"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800"
                  />
                </div>
              </div>

              {/* Dropoff Location */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">Dropoff Location</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City or Airport"
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800"
                  />
                </div>
              </div>

              {/* Pickup Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Date</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800"
                  />
                </div>
              </div>

              {/* Dropoff Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dropoff Date</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    value={dropoffDate}
                    onChange={(e) => setDropoffDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800"
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faSearch} />
                  Search
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                <FontAwesomeIcon icon={faFilter} />
                Filters
              </button>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Vehicle Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type</label>
                    <div className="flex flex-wrap gap-2">
                      {vehicleTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setVehicleType(type.id)}
                          className={`flex items-center gap-1 px-3 py-1 rounded-lg transition ${
                            vehicleType === type.id
                              ? 'bg-green-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <FontAwesomeIcon icon={type.icon} />
                          {type.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price Range: ${priceRange[0]} - ${priceRange[1]}/day
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>

                  {/* Transmission */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Transmission</label>
                    <div className="flex gap-2">
                      {['all', 'automatic', 'manual'].map((t) => (
                        <button
                          key={t}
                          onClick={() => setTransmission(t)}
                          className={`px-3 py-1 rounded-lg transition ${
                            transmission === t
                              ? 'bg-green-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sort By */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="reviews">Most Reviews</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            {filteredVehicles.length} vehicles found
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            <FontAwesomeIcon icon={faFilter} />
            Filters
          </button>
        </div>

        {/* Vehicle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div key={getVehicleId(vehicle)} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => toggleWishlist(getVehicleId(vehicle))}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  <FontAwesomeIcon
                    icon={wishlist.includes(getVehicleId(vehicle)) ? faHeart : faRegHeart}
                    className={wishlist.includes(getVehicleId(vehicle)) ? 'text-red-500' : 'text-gray-400'}
                  />
                </button>
                <div className="absolute top-3 left-3 bg-green-600 text-white px-2 py-1 rounded-lg text-sm font-semibold">
                  ${vehicle.price}/day
                </div>
                <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded-lg text-sm font-semibold text-gray-800">
                  <FontAwesomeIcon icon={getVehicleIcon(vehicle.type)} className="mr-1 text-green-500" />
                  {vehicle.category}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{vehicle.name}</h3>
                
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-green-500" />
                  <span>{vehicle.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{vehicle.company}</p>

                <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUsers} />
                    <span>{vehicle.seats} seats</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faSuitcase} />
                    <span>{vehicle.bags} bags</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faCog} />
                    <span>{vehicle.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faGasPump} />
                    <span>{vehicle.fuel}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded">
                    <FontAwesomeIcon icon={faStar} className="text-xs" />
                    <span className="font-semibold">{vehicle.rating}</span>
                  </div>
                  <span className="text-gray-500 text-sm">({vehicle.reviews} reviews)</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {vehicle.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
                  <FontAwesomeIcon icon={faCar} />
                  <span>{vehicle.mileage}</span>
                </div>

                <Link
                  to={`/transportation/${getVehicleId(vehicle)}`}
                  className="block w-full text-center bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-12">
            <FontAwesomeIcon icon={faCar} className="text-6xl text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No vehicles found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transportation;
