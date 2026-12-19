import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ImageUpload from '../../components/ImageUpload';
import {
  faGlobe,
  faSearch,
  faPlus,
  faEdit,
  faTrash,
  faMapMarkerAlt,
  faStar,
  faDollarSign
} from '@fortawesome/free-solid-svg-icons';

const INITIAL_FORM_DATA = {
  name: '',
  country: '',
  description: '',
  shortDescription: '',
  averageCost: '',
  rating: '',
  bestTimeToVisit: '',
  duration: '',
  image: ''
};

const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingDestination, setEditingDestination] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/destinations`);
      setDestinations(res.data.destinations);
    } catch (error) {
      console.error('Error fetching destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { image, ...restFormData } = formData;
    const payload = {
      ...restFormData,
      coverImage: image ? { url: image } : null
    };
    
    try {
      if (editingDestination) {
        await axios.put(`${import.meta.env.VITE_API_URL}/admin/destinations/${editingDestination._id}`, payload);
        toast.success('Destination updated successfully!');
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/admin/destinations`, payload);
        toast.success('Destination created successfully!');
      }
      
      setShowModal(false);
      setEditingDestination(null);
      setFormData(INITIAL_FORM_DATA);
      fetchDestinations();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save destination');
    }
  };

  const handleEdit = (destination) => {
    setEditingDestination(destination);
    setFormData({
      name: destination.name || '',
      country: destination.country || '',
      description: destination.description || '',
      shortDescription: destination.shortDescription || '',
      averageCost: destination.averageCost || '',
      rating: destination.rating || '',
      bestTimeToVisit: destination.bestTimeToVisit || '',
      duration: destination.duration || '',
      image: destination.coverImage?.url || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (destinationId) => {
    if (!window.confirm('Are you sure you want to delete this destination?')) return;
    
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/admin/destinations/${destinationId}`);
      setDestinations(destinations.filter(dest => dest._id !== destinationId));
      toast.success('Destination deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete destination');
    }
  };

  const filteredDestinations = destinations.filter(dest =>
    dest.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.country?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Destinations</h1>
            <p className="text-gray-600 mt-2">Add and manage travel destinations</p>
          </div>
          <button
            onClick={() => {
              setEditingDestination(null);
              setFormData(INITIAL_FORM_DATA);
              setShowModal(true);
            }}
            className="btn-primary"
          >
            <FontAwesomeIcon icon={faPlus} className="mr-2" />
            Add Destination
          </button>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((destination) => (
            <div key={destination._id} className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="relative h-48">
                {destination.coverImage?.url ? (
                  <img
                    src={destination.coverImage.url}
                    alt={destination.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                    <FontAwesomeIcon icon={faGlobe} className="text-white text-4xl opacity-50" />
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {destination.name}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="w-4 mr-2" />
                    <span>{destination.country}</span>
                  </div>
                  {destination.rating && (
                    <div className="flex items-center text-gray-600 text-sm">
                      <FontAwesomeIcon icon={faStar} className="w-4 mr-2 text-yellow-400" />
                      <span>{destination.rating}</span>
                    </div>
                  )}
                  {destination.averageCost && (
                    <div className="flex items-center text-gray-600 text-sm">
                      <FontAwesomeIcon icon={faDollarSign} className="w-4 mr-2" />
                      <span>${destination.averageCost}</span>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(destination)}
                    className="flex-1 btn-outline py-2 text-center text-sm"
                  >
                    <FontAwesomeIcon icon={faEdit} className="mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(destination._id)}
                    className="btn-outline py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingDestination ? 'Edit Destination' : 'Add New Destination'}
                  </h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <ImageUpload
                    value={formData.image}
                    onChange={(url) => setFormData(prev => ({ ...prev, image: url }))}
                    label="Destination Image"
                    uploadPath="/upload/content-image"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input"
                        required
                      />
                    </div>
                    <div>
                      <label className="label">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="input"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label">Short Description</label>
                    <input
                      type="text"
                      name="shortDescription"
                      value={formData.shortDescription}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="label">Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      className="input resize-none"
                      rows={4}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="label">Average Cost ($)</label>
                      <input
                        type="number"
                        name="averageCost"
                        value={formData.averageCost}
                        onChange={handleChange}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">Rating</label>
                      <input
                        type="number"
                        name="rating"
                        min="0"
                        max="5"
                        step="0.1"
                        value={formData.rating}
                        onChange={handleChange}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">Duration</label>
                      <input
                        type="text"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        className="input"
                        placeholder="e.g., 5-7 days"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label">Best Time to Visit</label>
                    <input
                      type="text"
                      name="bestTimeToVisit"
                      value={formData.bestTimeToVisit}
                      onChange={handleChange}
                      className="input"
                      placeholder="e.g., March to May"
                    />
                  </div>

                  <div className="flex justify-end space-x-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="btn-outline px-6 py-2"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn-primary px-6 py-2"
                    >
                      {editingDestination ? 'Update' : 'Create'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
