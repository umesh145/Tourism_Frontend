import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGlobe,
  faMapMarkerAlt,
  faStar,
  faDollarSign,
  faCalendar,
  faUsers,
  faArrowLeft,
  faHeart,
  faShare,
  faCheck
} from '@fortawesome/free-solid-svg-icons';

const DestinationDetail = () => {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDestination();
  }, [id]);

  const fetchDestination = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/destinations/${id}`);
      setDestination(res.data.destination);
    } catch (error) {
      console.error('Error fetching destination:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FontAwesomeIcon icon={faGlobe} className="text-6xl text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Destination not found</h2>
          <Link to="/destinations" className="btn-primary">
            Back to Destinations
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'attractions', label: 'Attractions' },
    { id: 'accommodations', label: 'Accommodations' },
    { id: 'reviews', label: 'Reviews' }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px]">
        {destination.coverImage?.url ? (
          <img
            src={destination.coverImage.url}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
            <FontAwesomeIcon icon={faGlobe} className="text-white text-8xl opacity-50" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <Link
              to="/destinations"
              className="inline-flex items-center text-white mb-4 hover:text-primary-300 transition-colors"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
              Back to Destinations
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {destination.name}
            </h1>
            <div className="flex items-center text-gray-200 text-lg">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" />
              {destination.country}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="border-b border-gray-200 mb-8">
                <nav className="flex space-x-8">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">About {destination.name}</h2>
                  <p className="text-gray-600 mb-6">{destination.description}</p>
                  
                  {destination.highlights && destination.highlights.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">Highlights</h3>
                      <ul className="space-y-2">
                        {destination.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start">
                            <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2 mt-1" />
                            <span className="text-gray-600">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'attractions' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Top Attractions</h2>
                  {destination.attractions && destination.attractions.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {destination.attractions.map((attraction, index) => (
                        <div key={index} className="card p-4">
                          <h3 className="font-semibold text-gray-900 mb-2">{attraction.name}</h3>
                          <p className="text-gray-600 text-sm">{attraction.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No attractions listed yet.</p>
                  )}
                </div>
              )}

              {activeTab === 'accommodations' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Accommodations</h2>
                  {destination.accommodations && destination.accommodations.length > 0 ? (
                    <div className="space-y-4">
                      {destination.accommodations.map((accommodation, index) => (
                        <div key={index} className="card p-4">
                          <h3 className="font-semibold text-gray-900 mb-2">{accommodation.name}</h3>
                          <p className="text-gray-600 text-sm mb-2">{accommodation.description}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <FontAwesomeIcon icon={faDollarSign} className="mr-1" />
                            <span>${accommodation.price} / night</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No accommodations listed yet.</p>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Reviews</h2>
                  {destination.reviews && destination.reviews.length > 0 ? (
                    <div className="space-y-4">
                      {destination.reviews.map((review, index) => (
                        <div key={index} className="card p-4">
                          <div className="flex items-center mb-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <FontAwesomeIcon
                                  key={i}
                                  icon={faStar}
                                  className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                                />
                              ))}
                            </div>
                            <span className="ml-2 text-sm text-gray-500">{review.user?.firstName}</span>
                          </div>
                          <p className="text-gray-600">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                  )}
                </div>
              )}
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-24">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <FontAwesomeIcon icon={faStar} className="text-yellow-400 mr-1" />
                      <span className="font-semibold">{destination.rating || 0}</span>
                      <span className="text-gray-500 ml-1">({destination.reviewCount || 0} reviews)</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 rounded-full hover:bg-gray-100">
                        <FontAwesomeIcon icon={faHeart} className="text-gray-400" />
                      </button>
                      <button className="p-2 rounded-full hover:bg-gray-100">
                        <FontAwesomeIcon icon={faShare} className="text-gray-400" />
                      </button>
                    </div>
                  </div>

                  {destination.averageCost && (
                    <div className="text-3xl font-bold text-gray-900 mb-4">
                      ${destination.averageCost}
                      <span className="text-base font-normal text-gray-500"> / person</span>
                    </div>
                  )}

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-600">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 mr-3" />
                      <span>{destination.country}</span>
                    </div>
                    {destination.bestTimeToVisit && (
                      <div className="flex items-center text-gray-600">
                        <FontAwesomeIcon icon={faCalendar} className="w-5 mr-3" />
                        <span>Best time: {destination.bestTimeToVisit}</span>
                      </div>
                    )}
                    {destination.duration && (
                      <div className="flex items-center text-gray-600">
                        <FontAwesomeIcon icon={faUsers} className="w-5 mr-3" />
                        <span>{destination.duration}</span>
                      </div>
                    )}
                  </div>

                  <Link
                    to="/create-trip"
                    className="btn-primary w-full py-3 text-center"
                  >
                    Plan Your Trip
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DestinationDetail;