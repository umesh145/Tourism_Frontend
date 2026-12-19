import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHotel,
  faStar,
  faMapMarkerAlt,
  faWifi,
  faParking,
  faSwimmingPool,
  faUtensils,
  faDumbbell,
  faSpa,
  faSearch,
  faFilter,
  faSort,
  faHeart
} from '@fortawesome/free-solid-svg-icons';
import { faHeart as faRegHeart } from '@fortawesome/free-regular-svg-icons';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [starRating, setStarRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/hotels`);
      setHotels(res.data.hotels);
      setFilteredHotels(res.data.hotels);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = hotels;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(hotel =>
        hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Price filter
    filtered = filtered.filter(hotel =>
      hotel.price >= priceRange[0] && hotel.price <= priceRange[1]
    );

    // Star rating filter
    if (starRating > 0) {
      filtered = filtered.filter(hotel => hotel.stars >= starRating);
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

    setFilteredHotels(filtered);
  }, [searchTerm, priceRange, starRating, sortBy, hotels]);

  const toggleWishlist = (hotelId) => {
    setWishlist(prev =>
      prev.includes(hotelId)
        ? prev.filter(id => id !== hotelId)
        : [...prev, hotelId]
    );
  };

  const getHotelId = (hotel) => hotel?._id || hotel?.id;

  const getPlanTripUrl = (hotel) => {
    const params = new URLSearchParams({
      destination: hotel.location || hotel.name,
      accommodationType: 'hotel',
      transportation: 'flight',
      budget: String(Math.round((hotel.price || 0) * 2)),
      notes: `Hotel option selected: ${hotel.name}`
    });
    return `/traveler/trips/new?${params.toString()}`;
  };

  const getAmenityIcon = (amenity) => {
    const icons = {
      wifi: faWifi,
      parking: faParking,
      pool: faSwimmingPool,
      restaurant: faUtensils,
      gym: faDumbbell,
      spa: faSpa
    };
    return icons[amenity] || faHotel;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Stay</h1>
          <p className="text-xl mb-8">Discover amazing hotels, resorts, and accommodations worldwide</p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg p-4 shadow-lg max-w-4xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search hotels, destinations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                <FontAwesomeIcon icon={faFilter} />
                Filters
              </button>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price Range: ${priceRange[0]} - ${priceRange[1]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>

                  {/* Star Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum Star Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setStarRating(star === starRating ? 0 : star)}
                          className={`p-2 rounded ${starRating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          <FontAwesomeIcon icon={faStar} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sort By */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rating</option>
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
            {filteredHotels.length} hotels found
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            <FontAwesomeIcon icon={faFilter} />
            Filters
          </button>
        </div>

        {/* Hotel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHotels.map((hotel) => (
            <div key={getHotelId(hotel)} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => toggleWishlist(getHotelId(hotel))}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  <FontAwesomeIcon
                    icon={wishlist.includes(getHotelId(hotel)) ? faHeart : faRegHeart}
                    className={wishlist.includes(getHotelId(hotel)) ? 'text-red-500' : 'text-gray-400'}
                  />
                </button>
                <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded-lg shadow">
                  <span className="text-sm font-semibold text-gray-800">${hotel.price}</span>
                  <span className="text-xs text-gray-500">/night</span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(hotel.stars)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
                  ))}
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-2">{hotel.name}</h3>
                
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-blue-500" />
                  <span>{hotel.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hotel.description}</p>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    <FontAwesomeIcon icon={faStar} className="text-xs" />
                    <span className="font-semibold">{hotel.rating}</span>
                  </div>
                  <span className="text-gray-500 text-sm">({hotel.reviews} reviews)</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {(hotel.amenities || []).slice(0, 4).map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-1 text-gray-500 text-sm"
                    >
                      <FontAwesomeIcon icon={getAmenityIcon(amenity)} />
                      <span className="capitalize">{amenity}</span>
                    </div>
                  ))}
                  {(hotel.amenities || []).length > 4 && (
                    <span className="text-gray-500 text-sm">+{(hotel.amenities || []).length - 4} more</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to={`/hotels/${getHotelId(hotel)}`}
                    className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    View Details
                  </Link>
                  <Link
                    to={getPlanTripUrl(hotel)}
                    className="block w-full text-center border border-blue-300 text-blue-700 py-2 rounded-lg hover:bg-blue-50 transition"
                  >
                    Plan Trip
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <div className="text-center py-12">
            <FontAwesomeIcon icon={faHotel} className="text-6xl text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No hotels found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hotels;
