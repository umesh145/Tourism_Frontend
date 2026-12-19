import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGlobe,
  faMapMarkerAlt,
  faStar,
  faDollarSign,
  faSearch,
  faFilter,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';

const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    country: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchDestinations();
  }, [filters]);

  const fetchDestinations = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.country) params.append('country', filters.country);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);

      const res = await axios.get(`${import.meta.env.VITE_API_URL}/destinations?${params}`);
      setDestinations(res.data.destinations);
    } catch (error) {
      console.error('Error fetching destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      country: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-accent-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Destinations</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Discover amazing places around the world and plan your next adventure.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white shadow-md py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Search destinations..."
                  className="input pl-10"
                />
              </div>
            </div>

            {/* Country */}
            <div>
              <input
                type="text"
                name="country"
                value={filters.country}
                onChange={handleFilterChange}
                placeholder="Country"
                className="input"
              />
            </div>

            {/* Min Price */}
            <div>
              <input
                type="number"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleFilterChange}
                placeholder="Min Price"
                className="input"
              />
            </div>

            {/* Max Price */}
            <div>
              <input
                type="number"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                placeholder="Max Price"
                className="input"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="btn-outline px-4 py-2 text-sm"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="section bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : destinations.length === 0 ? (
            <div className="text-center py-12">
              <FontAwesomeIcon icon={faGlobe} className="text-6xl text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No destinations found</h3>
              <p className="text-gray-500">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.map((destination) => (
                <Link
                  key={destination._id}
                  to={`/destinations/${destination._id}`}
                  className="card-hover group"
                >
                  <div className="relative h-64 overflow-hidden">
                    {destination.coverImage?.url ? (
                      <img
                        src={destination.coverImage.url}
                        alt={destination.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                        <FontAwesomeIcon icon={faGlobe} className="text-white text-6xl opacity-50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {destination.name}
                      </h3>
                      <div className="flex items-center text-gray-200 text-sm">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" />
                        {destination.country}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {destination.shortDescription || destination.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faStar} className="text-yellow-400 mr-1" />
                          <span>{destination.rating || 0}</span>
                        </div>
                        {destination.averageCost && (
                          <div className="flex items-center">
                            <FontAwesomeIcon icon={faDollarSign} className="mr-1" />
                            <span>${destination.averageCost}</span>
                          </div>
                        )}
                      </div>
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="text-primary-600 group-hover:translate-x-2 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Destinations;