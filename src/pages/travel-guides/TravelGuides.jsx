import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBook,
  faMapMarkerAlt,
  faCalendar,
  faUser,
  faSearch,
  faFilter,
  faSort,
  faHeart,
  faShare,
  faBookmark,
  faClock,
  faTag,
  faArrowRight,
  faGlobe,
  faMountain,
  faUmbrellaBeach,
  faCity,
  faLandmark,
  faUtensils
} from '@fortawesome/free-solid-svg-icons';
import {
  faHeart as faRegHeart,
  faBookmark as faRegBookmark
} from '@fortawesome/free-regular-svg-icons';

const TravelGuides = () => {
  const [guides, setGuides] = useState([]);
  const [filteredGuides, setFilteredGuides] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [wishlist, setWishlist] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTravelGuides();
  }, []);

  const fetchTravelGuides = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/travel-guides`);
      setGuides(res.data.guides);
      setFilteredGuides(res.data.guides);
    } catch (error) {
      console.error('Error fetching travel guides:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = guides;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(guide =>
        (guide.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (guide.excerpt || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (guide.tags || []).some(tag => String(tag).toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (category !== 'all') {
      filtered = filtered.filter(guide => guide.category === category);
    }

    // Sorting
    switch (sortBy) {
      case 'latest':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'popular':
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case 'comments':
        filtered.sort((a, b) => b.comments - a.comments);
        break;
      default:
        break;
    }

    setFilteredGuides(filtered);
  }, [searchTerm, category, sortBy, guides]);

  const toggleWishlist = (guideId) => {
    setWishlist(prev =>
      prev.includes(guideId)
        ? prev.filter(id => id !== guideId)
        : [...prev, guideId]
    );
  };

  const toggleBookmark = (guideId) => {
    setBookmarks(prev =>
      prev.includes(guideId)
        ? prev.filter(id => id !== guideId)
        : [...prev, guideId]
    );
  };

  const getGuideId = (guide) => guide?._id || guide?.id;

  const getCategoryIcon = (cat) => {
    const icons = {
      destination: faGlobe,
      tips: faBook,
      food: faUtensils,
      adventure: faMountain
    };
    return icons[cat] || faBook;
  };

  const getCategoryColor = (cat) => {
    const colors = {
      destination: 'bg-blue-100 text-blue-800',
      tips: 'bg-green-100 text-green-800',
      food: 'bg-orange-100 text-orange-800',
      adventure: 'bg-purple-100 text-purple-800'
    };
    return colors[cat] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const categories = [
    { id: 'all', name: 'All Guides', icon: faBook },
    { id: 'destination', name: 'Destinations', icon: faGlobe },
    { id: 'tips', name: 'Travel Tips', icon: faBook },
    { id: 'food', name: 'Food & Cuisine', icon: faUtensils },
    { id: 'adventure', name: 'Adventure', icon: faMountain }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Travel Guides & Tips</h1>
          <p className="text-xl mb-8">Expert advice and inspiration for your next adventure</p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg p-4 shadow-lg max-w-4xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search guides, destinations, tips..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Category */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setCategory(cat.id)}
                          className={`flex items-center gap-1 px-3 py-1 rounded-lg transition ${
                            category === cat.id
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <FontAwesomeIcon icon={cat.icon} />
                          {cat.name}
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
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="latest">Latest</option>
                      <option value="popular">Most Popular</option>
                      <option value="comments">Most Comments</option>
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
                    ? 'bg-indigo-600 text-white'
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
            {filteredGuides.length} guide{filteredGuides.length !== 1 ? 's' : ''} found
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg"
          >
            <FontAwesomeIcon icon={faFilter} />
            Filters
          </button>
        </div>

        {/* Featured Guide */}
        {filteredGuides.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative">
                <img
                  src={filteredGuides[0].image || '/tourism.svg'}
                  alt={filteredGuides[0].title}
                  className="w-full h-64 md:h-full object-cover"
                />
                <button
                  onClick={() => toggleWishlist(getGuideId(filteredGuides[0]))}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  <FontAwesomeIcon
                    icon={wishlist.includes(getGuideId(filteredGuides[0])) ? faHeart : faRegHeart}
                    className={wishlist.includes(getGuideId(filteredGuides[0])) ? 'text-red-500' : 'text-gray-400'}
                  />
                </button>
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-lg text-sm font-semibold ${getCategoryColor(filteredGuides[0].category)}`}>
                  <FontAwesomeIcon icon={getCategoryIcon(filteredGuides[0].category)} className="mr-1" />
                  {filteredGuides[0].category.charAt(0).toUpperCase() + filteredGuides[0].category.slice(1)}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUser} />
                    <span>{filteredGuides[0].author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faCalendar} />
                    <span>{formatDate(filteredGuides[0].date)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faClock} />
                    <span>{filteredGuides[0].readTime}</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">{filteredGuides[0].title}</h2>
                <p className="text-gray-600 mb-4">{filteredGuides[0].excerpt}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {(filteredGuides[0].tags || []).map((tag, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      <FontAwesomeIcon icon={faTag} className="mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{filteredGuides[0].likes} likes</span>
                    <span>{filteredGuides[0].comments} comments</span>
                  </div>
                  <Link
                    to={`/travel-guides/${getGuideId(filteredGuides[0])}`}
                    className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700"
                  >
                    Read More
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Guide Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.slice(1).map((guide) => (
            <div key={getGuideId(guide)} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={guide.image || '/tourism.svg'}
                  alt={guide.title}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => toggleWishlist(getGuideId(guide))}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  <FontAwesomeIcon
                    icon={wishlist.includes(getGuideId(guide)) ? faHeart : faRegHeart}
                    className={wishlist.includes(getGuideId(guide)) ? 'text-red-500' : 'text-gray-400'}
                  />
                </button>
                <button
                  onClick={() => toggleBookmark(getGuideId(guide))}
                  className="absolute top-3 right-12 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  <FontAwesomeIcon
                    icon={bookmarks.includes(getGuideId(guide)) ? faBookmark : faRegBookmark}
                    className={bookmarks.includes(getGuideId(guide)) ? 'text-yellow-500' : 'text-gray-400'}
                  />
                </button>
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-lg text-sm font-semibold ${getCategoryColor(guide.category)}`}>
                  <FontAwesomeIcon icon={getCategoryIcon(guide.category)} className="mr-1" />
                  {guide.category.charAt(0).toUpperCase() + guide.category.slice(1)}
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUser} />
                    <span>{guide.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faClock} />
                    <span>{guide.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{guide.title}</h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{guide.excerpt}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {(guide.tags || []).slice(0, 2).map((tag, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{guide.likes} likes</span>
                    <span>{guide.comments} comments</span>
                  </div>
                  <Link
                    to={`/travel-guides/${getGuideId(guide)}`}
                    className="flex items-center gap-1 text-indigo-600 font-medium hover:text-indigo-700"
                  >
                    Read
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGuides.length === 0 && (
          <div className="text-center py-12">
            <FontAwesomeIcon icon={faBook} className="text-6xl text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No guides found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TravelGuides;
