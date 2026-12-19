import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlane, 
  faUser, 
  faSignOutAlt, 
  faBars, 
  faTimes,
  faHotel,
  faCar,
  faUtensils,
  faHiking,
  faHeart,
  faCalendarAlt,
  faGlobe,
  faQuestionCircle,
  faCloudSun
} from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const services = [
    { name: 'Hotels', path: '/hotels', icon: faHotel },
    { name: 'Flights', path: '/flights', icon: faPlane },
    { name: 'Activities', path: '/activities', icon: faHiking },
    { name: 'Restaurants', path: '/restaurants', icon: faUtensils },
    { name: 'Transportation', path: '/transportation', icon: faCar },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/tourism.svg" alt="Tourism Logo" className="h-8 w-8" />
              <span className="text-xl font-bold text-gray-800">Tourism</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition">
              Home
            </Link>
            <Link to="/destinations" className="text-gray-600 hover:text-blue-600 transition">
              Destinations
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="text-gray-600 hover:text-blue-600 transition flex items-center"
              >
                Services
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      to={service.path}
                      onClick={() => setIsServicesOpen(false)}
                      className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <FontAwesomeIcon icon={service.icon} className="w-5 mr-3" />
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/travel-guides" className="text-gray-600 hover:text-blue-600 transition">
              Travel Guides
            </Link>
            <Link to="/weather" className="text-gray-600 hover:text-blue-600 transition">
              Weather
            </Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 transition">
              About
            </Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition">
              Contact
            </Link>
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/wishlist" className="text-gray-600 hover:text-blue-600 transition">
                  <FontAwesomeIcon icon={faHeart} className="text-xl" />
                </Link>
                <Link to="/bookings" className="text-gray-600 hover:text-blue-600 transition">
                  <FontAwesomeIcon icon={faCalendarAlt} className="text-xl" />
                </Link>
                <Link to="/support" className="text-gray-600 hover:text-blue-600 transition">
                  <FontAwesomeIcon icon={faQuestionCircle} className="text-xl" />
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="text-gray-600 hover:text-blue-600 transition">
                    <span className="text-sm font-medium">Admin</span>
                  </Link>
                )}
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition">
                    <FontAwesomeIcon icon={faUser} className="text-xl" />
                    <span>{user.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-blue-600 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-blue-600 transition"
            >
              <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} className="text-2xl" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                Home
              </Link>
              <Link
                to="/destinations"
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                Destinations
              </Link>
              
              {/* Mobile Services */}
              <div className="border-t pt-3">
                <p className="text-sm font-semibold text-gray-500 mb-2">Services</p>
                {services.map((service) => (
                  <Link
                    key={service.name}
                    to={service.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center py-2 text-gray-600 hover:text-blue-600 transition"
                  >
                    <FontAwesomeIcon icon={service.icon} className="w-5 mr-3" />
                    {service.name}
                  </Link>
                ))}
              </div>

              <Link
                to="/travel-guides"
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                Travel Guides
              </Link>
              <Link
                to="/weather"
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                Weather
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                Contact
              </Link>

              {user ? (
                <>
                  <div className="border-t pt-3">
                    <Link
                      to="/wishlist"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center py-2 text-gray-600 hover:text-blue-600 transition"
                    >
                      <FontAwesomeIcon icon={faHeart} className="w-5 mr-3" />
                      Wishlist
                    </Link>
                    <Link
                      to="/bookings"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center py-2 text-gray-600 hover:text-blue-600 transition"
                    >
                      <FontAwesomeIcon icon={faCalendarAlt} className="w-5 mr-3" />
                      My Bookings
                    </Link>
                    <Link
                      to="/support"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center py-2 text-gray-600 hover:text-blue-600 transition"
                    >
                      <FontAwesomeIcon icon={faQuestionCircle} className="w-5 mr-3" />
                      Support
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center py-2 text-gray-600 hover:text-blue-600 transition"
                    >
                      <FontAwesomeIcon icon={faUser} className="w-5 mr-3" />
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center w-full py-2 text-gray-600 hover:text-blue-600 transition"
                    >
                      <FontAwesomeIcon icon={faSignOutAlt} className="w-5 mr-3" />
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="border-t pt-3 space-y-2">
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-center py-2 text-gray-600 hover:text-blue-600 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;