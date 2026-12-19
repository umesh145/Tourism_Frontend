import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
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
  faHeart,
  faCalendar,
  faUsers,
  faCheck,
  faTimes,
  faChevronLeft,
  faChevronRight,
  faPhone,
  faEnvelope,
  faGlobe
} from '@fortawesome/free-solid-svg-icons';
import { faHeart as faRegHeart } from '@fortawesome/free-regular-svg-icons';

const HotelDetail = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [wishlist, setWishlist] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/hotels/${id}`);
        setHotel(res.data.hotel);
        setError(null);
      } catch (err) {
        console.error('Error fetching hotel:', err);
        setError('Hotel not found');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchHotel();
    }
  }, [id]);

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

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return 0;
  };

  const calculateTotal = () => {
    if (selectedRoom) {
      const nights = calculateNights();
      return selectedRoom.price * nights;
    }
    return 0;
  };

  const handleBooking = () => {
    if (!checkIn || !checkOut || !selectedRoom) {
      toast.error('Please select dates and room type');
      return;
    }

    const params = new URLSearchParams({
      destination: hotel.location || hotel.name,
      startDate: checkIn,
      endDate: checkOut,
      travelers: String(guests),
      accommodationType: 'hotel',
      transportation: 'flight',
      budget: String(Math.round(calculateTotal() * 1.12)),
      notes: `Hotel option: ${hotel.name} | Room: ${selectedRoom.name}`
    });

    navigate(`/traveler/trips/new?${params.toString()}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading hotel details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-red-600 mb-4">{error}</p>
          <Link to="/hotels" className="text-blue-600 hover:underline">
            Back to Hotels
          </Link>
        </div>
      </div>
    );
  }

  if (!hotel) {
    return null;
  }

  const hotelImages = Array.isArray(hotel.images) && hotel.images.length > 0
    ? hotel.images
    : (hotel.image ? [hotel.image] : ['/tourism.svg']);

  const hotelAmenities = Array.isArray(hotel.amenities) ? hotel.amenities : [];

  const fallbackRooms = [
    {
      id: 'standard',
      name: 'Standard Room',
      description: 'Comfort room with city view.',
      size: '28 sqm',
      capacity: 2,
      price: Math.max(Number(hotel.price || 0), 80)
    },
    {
      id: 'deluxe',
      name: 'Deluxe Room',
      description: 'Spacious room with upgraded amenities.',
      size: '38 sqm',
      capacity: 3,
      price: Math.max(Number(hotel.price || 0) + 45, 120)
    }
  ];

  const hotelRooms = Array.isArray(hotel.rooms) && hotel.rooms.length > 0 ? hotel.rooms : fallbackRooms;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Image Gallery */}
      <div className="relative h-96 md:h-[500px] bg-gray-900">
        <img
          src={hotelImages[currentImageIndex]}
          alt={hotel.name}
          className="w-full h-full object-cover"
        />
        
        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? hotelImages.length - 1 : prev - 1))}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-gray-800" />
        </button>
        <button
          onClick={() => setCurrentImageIndex((prev) => (prev === hotelImages.length - 1 ? 0 : prev + 1))}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition"
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-gray-800" />
        </button>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {hotelImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentImageIndex ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => setWishlist(!wishlist)}
          className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          <FontAwesomeIcon
            icon={wishlist ? faHeart : faRegHeart}
            className={wishlist ? 'text-red-500 text-xl' : 'text-gray-400 text-xl'}
          />
        </button>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hotel Header */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(hotel.stars)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400" />
                ))}
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{hotel.name}</h1>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-blue-500" />
                <span>{hotel.location}</span>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-lg">
                  <FontAwesomeIcon icon={faStar} />
                  <span className="font-semibold">{hotel.rating}</span>
                </div>
                <span className="text-gray-500">({hotel.reviews} reviews)</span>
              </div>
              <p className="text-gray-600">{hotel.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {hotelAmenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-gray-600">
                    <FontAwesomeIcon icon={getAmenityIcon(amenity)} className="text-blue-500" />
                    <span className="capitalize">{amenity.replace('-', ' ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room Types */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Available Rooms</h2>
              <div className="space-y-4">
                {hotelRooms.map((room) => {
                  const roomKey = room.id || room._id;
                  return (
                  <div
                    key={roomKey}
                    onClick={() => setSelectedRoom(room)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                      (selectedRoom?.id || selectedRoom?._id) === roomKey
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{room.name}</h3>
                        <p className="text-gray-600 text-sm">{room.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span>Size: {room.size}</span>
                          <span>Capacity: {room.capacity} guests</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">${room.price}</p>
                        <p className="text-gray-500 text-sm">per night</p>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* Policies */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Hotel Policies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Check-in</p>
                    <p className="text-gray-600">{hotel.policies?.checkIn || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Check-out</p>
                    <p className="text-gray-600">{hotel.policies?.checkOut || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Cancellation</p>
                    <p className="text-gray-600">{hotel.policies?.cancellation || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Children</p>
                    <p className="text-gray-600">{hotel.policies?.children || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faTimes} className="text-red-500 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Pets</p>
                    <p className="text-gray-600">{hotel.policies?.pets || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Book Your Stay</h2>
              
              <div className="space-y-4">
                {/* Check-in Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
                  <div className="relative">
                    <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Check-out Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
                  <div className="relative">
                    <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Guests */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                  <div className="relative">
                    <FontAwesomeIcon icon={faUsers} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Selected Room */}
                {selectedRoom && (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="font-medium text-gray-800">{selectedRoom.name}</p>
                    <p className="text-sm text-gray-600">${selectedRoom.price} per night</p>
                  </div>
                )}

                {/* Price Summary */}
                {selectedRoom && checkIn && checkOut && (
                  <div className="border-t pt-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">${selectedRoom.price} x {calculateNights()} nights</span>
                      <span className="font-medium">${calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Taxes & fees</span>
                      <span className="font-medium">${Math.round(calculateTotal() * 0.12)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="font-semibold text-gray-800">Total</span>
                      <span className="font-bold text-blue-600">${Math.round(calculateTotal() * 1.12)}</span>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                <button
                  onClick={handleBooking}
                  disabled={!selectedRoom || !checkIn || !checkOut}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Plan This Stay
                </button>
              </div>

              {/* Contact Info */}
              {hotel.contact && (
                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-semibold text-gray-800 mb-3">Contact Hotel</h3>
                  <div className="space-y-2 text-sm">
                    {hotel.contact.phone && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <FontAwesomeIcon icon={faPhone} className="text-blue-500" />
                        <span>{hotel.contact.phone}</span>
                      </div>
                    )}
                    {hotel.contact.email && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <FontAwesomeIcon icon={faEnvelope} className="text-blue-500" />
                        <span>{hotel.contact.email}</span>
                      </div>
                    )}
                    {hotel.contact.website && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <FontAwesomeIcon icon={faGlobe} className="text-blue-500" />
                        <span>{hotel.contact.website}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetail;
