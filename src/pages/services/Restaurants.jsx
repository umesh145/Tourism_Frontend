import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUtensils,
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
  faPhone,
  faGlobe,
  faWineGlass,
  faPizzaSlice,
  faFish,
  faLeaf,
  faDrumstickBite
} from '@fortawesome/free-solid-svg-icons';
import { faHeart as faRegHeart } from '@fortawesome/free-regular-svg-icons';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisine, setCuisine] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [rating, setRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/restaurants`);
      setRestaurants(res.data.restaurants);
      setFilteredRestaurants(res.data.restaurants);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = restaurants;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Cuisine filter
    if (cuisine !== 'all') {
      filtered = filtered.filter(restaurant => restaurant.cuisine === cuisine);
    }

    // Price range filter
    if (priceRange !== 'all') {
      filtered = filtered.filter(restaurant => restaurant.priceLevel === priceRange);
    }

    // Rating filter
    if (rating > 0) {
      filtered = filtered.filter(restaurant => restaurant.rating >= rating);
    }

    // Sorting
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.priceLevel.length - b.priceLevel.length);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.priceLevel.length - a.priceLevel.length);
        break;
      default:
        // recommended - keep original order
        break;
    }

    setFilteredRestaurants(filtered);
  }, [searchTerm, cuisine, priceRange, rating, sortBy, restaurants]);

  const toggleWishlist = (restaurantId) => {
    setWishlist(prev =>
      prev.includes(restaurantId)
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  const getRestaurantId = (restaurant) => restaurant?._id || restaurant?.id;

  const getCuisineIcon = (cuisineType) => {
    const icons = {
      french: faWineGlass,
      japanese: faFish,
      italian: faPizzaSlice,
      thai: faLeaf,
      steakhouse: faDrumstickBite,
      chinese: faUtensils
    };
    return icons[cuisineType] || faUtensils;
  };

  const cuisines = [
    { id: 'all', name: 'All Cuisines' },
    { id: 'french', name: 'French' },
    { id: 'japanese', name: 'Japanese' },
    { id: 'italian', name: 'Italian' },
    { id: 'thai', name: 'Thai' },
    { id: 'steakhouse', name: 'Steakhouse' },
    { id: 'chinese', name: 'Chinese' }
  ];

  const priceLevels = [
    { id: 'all', name: 'All Prices' },
    { id: '$', name: '$ - Budget' },
    { id: '$$', name: '$$ - Moderate' },
    { id: '$$$', name: '$$$ - Upscale' },
    { id: '$$$$', name: '$$$$ - Fine Dining' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find the Best Restaurants</h1>
          <p className="text-xl mb-8">Discover amazing dining experiences worldwide</p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg p-4 shadow-lg max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Search */}
              <div className="lg:col-span-2 relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search restaurants, cuisines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-800"
                />
              </div>

              {/* Date */}
              <div className="relative">
                <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-800"
                />
              </div>

              {/* Time */}
              <div className="relative">
                <FontAwesomeIcon icon={faClock} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-800"
                >
                  <option value="">Select Time</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>

              {/* Guests */}
              <div className="relative">
                <FontAwesomeIcon icon={faUsers} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-800"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                <FontAwesomeIcon icon={faFilter} />
                More Filters
              </button>
              <button className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                Search
              </button>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Cuisine */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cuisine</label>
                    <select
                      value={cuisine}
                      onChange={(e) => setCuisine(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      {cuisines.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                    <select
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      {priceLevels.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                    <div className="flex gap-2">
                      {[0, 4, 4.5, 4.8].map((r) => (
                        <button
                          key={r}
                          onClick={() => setRating(r)}
                          className={`px-3 py-1 rounded-lg transition ${
                            rating === r
                              ? 'bg-red-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {r === 0 ? 'Any' : `${r}+`}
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
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="rating">Highest Rated</option>
                      <option value="reviews">Most Reviews</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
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
            {filteredRestaurants.length} restaurants found
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg"
          >
            <FontAwesomeIcon icon={faFilter} />
            Filters
          </button>
        </div>

        {/* Restaurant Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <div key={getRestaurantId(restaurant)} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => toggleWishlist(getRestaurantId(restaurant))}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  <FontAwesomeIcon
                    icon={wishlist.includes(getRestaurantId(restaurant)) ? faHeart : faRegHeart}
                    className={wishlist.includes(getRestaurantId(restaurant)) ? 'text-red-500' : 'text-gray-400'}
                  />
                </button>
                <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-lg text-sm font-semibold text-gray-800">
                  {restaurant.priceLevel}
                </div>
                <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded-lg text-sm font-semibold text-gray-800">
                  <FontAwesomeIcon icon={getCuisineIcon(restaurant.cuisine)} className="mr-1 text-red-500" />
                  {restaurant.cuisine.charAt(0).toUpperCase() + restaurant.cuisine.slice(1)}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{restaurant.name}</h3>
                
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-red-500" />
                  <span>{restaurant.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{restaurant.description}</p>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 bg-red-100 text-red-800 px-2 py-1 rounded">
                    <FontAwesomeIcon icon={faStar} className="text-xs" />
                    <span className="font-semibold">{restaurant.rating}</span>
                  </div>
                  <span className="text-gray-500 text-sm">({restaurant.reviews} reviews)</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {restaurant.specialties.slice(0, 2).map((specialty, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {specialty}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faClock} />
                    <span>{restaurant.hours}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/restaurants/${getRestaurantId(restaurant)}`}
                    className="flex-1 text-center bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                  >
                    View Menu
                  </Link>
                  <button className="flex-1 text-center bg-white border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50 transition">
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <div className="text-center py-12">
            <FontAwesomeIcon icon={faUtensils} className="text-6xl text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No restaurants found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
