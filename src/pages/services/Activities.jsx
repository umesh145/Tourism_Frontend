import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHiking,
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
  faMountain,
  faUmbrellaBeach,
  faShip,
  faCamera,
  faUtensils,
  faMusic,
  faLandmark
} from '@fortawesome/free-solid-svg-icons';
import { faHeart as faRegHeart } from '@fortawesome/free-regular-svg-icons';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [duration, setDuration] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/activities`);
      setActivities(res.data.activities);
      setFilteredActivities(res.data.activities);
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = activities;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(activity =>
        activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (category !== 'all') {
      filtered = filtered.filter(activity => activity.category === category);
    }

    // Price filter
    filtered = filtered.filter(activity =>
      activity.price >= priceRange[0] && activity.price <= priceRange[1]
    );

    // Duration filter
    if (duration !== 'all') {
      filtered = filtered.filter(activity => {
        const hours = parseInt(activity.duration);
        switch (duration) {
          case 'short': return hours <= 3;
          case 'medium': return hours > 3 && hours <= 6;
          case 'long': return hours > 6;
          default: return true;
        }
      });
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
        // popular - keep original order
        break;
    }

    setFilteredActivities(filtered);
  }, [searchTerm, category, priceRange, duration, sortBy, activities]);

  const toggleWishlist = (activityId) => {
    setWishlist(prev =>
      prev.includes(activityId)
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  const getActivityId = (activity) => activity?._id || activity?.id;

  const getCategoryIcon = (cat) => {
    const icons = {
      cultural: faLandmark,
      adventure: faMountain,
      relaxation: faUmbrellaBeach,
      food: faUtensils,
      nature: faMountain
    };
    return icons[cat] || faHiking;
  };

  const categories = [
    { id: 'all', name: 'All', icon: faHiking },
    { id: 'cultural', name: 'Cultural', icon: faLandmark },
    { id: 'adventure', name: 'Adventure', icon: faMountain },
    { id: 'relaxation', name: 'Relaxation', icon: faUmbrellaBeach },
    { id: 'food', name: 'Food & Drink', icon: faUtensils },
    { id: 'nature', name: 'Nature', icon: faMountain }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Amazing Experiences</h1>
          <p className="text-xl mb-8">Find and book unique tours, activities, and adventures worldwide</p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg p-4 shadow-lg max-w-4xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search activities, tours, experiences..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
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
                      max="500"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="all">Any Duration</option>
                      <option value="short">Up to 3 hours</option>
                      <option value="medium">3-6 hours</option>
                      <option value="long">Full day (6+ hours)</option>
                    </select>
                  </div>

                  {/* Sort By */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="popular">Most Popular</option>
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

      {/* Category Tabs */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 py-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition ${
                  category === cat.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FontAwesomeIcon icon={cat.icon} />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            {filteredActivities.length} activities found
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg"
          >
            <FontAwesomeIcon icon={faFilter} />
            Filters
          </button>
        </div>

        {/* Activity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((activity) => (
            <div key={getActivityId(activity)} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={activity.image}
                  alt={activity.name}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => toggleWishlist(getActivityId(activity))}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  <FontAwesomeIcon
                    icon={wishlist.includes(getActivityId(activity)) ? faHeart : faRegHeart}
                    className={wishlist.includes(getActivityId(activity)) ? 'text-red-500' : 'text-gray-400'}
                  />
                </button>
                <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-lg text-sm font-semibold">
                  ${activity.price}
                </div>
                <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded-lg text-sm font-semibold text-gray-800">
                  <FontAwesomeIcon icon={getCategoryIcon(activity.category)} className="mr-1 text-orange-500" />
                  {activity.category}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{activity.name}</h3>
                
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-orange-500" />
                  <span>{activity.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{activity.description}</p>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faClock} />
                    <span>{activity.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUsers} />
                    <span>Max {activity.maxGroup}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 bg-orange-100 text-orange-800 px-2 py-1 rounded">
                    <FontAwesomeIcon icon={faStar} className="text-xs" />
                    <span className="font-semibold">{activity.rating}</span>
                  </div>
                  <span className="text-gray-500 text-sm">({activity.reviews} reviews)</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {activity.highlights.slice(0, 2).map((highlight, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {highlight}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/activities/${getActivityId(activity)}`}
                  className="block w-full text-center bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-12">
            <FontAwesomeIcon icon={faHiking} className="text-6xl text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No activities found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Activities;
