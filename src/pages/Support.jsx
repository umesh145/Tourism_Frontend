import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faQuestionCircle,
  faSearch,
  faChevronDown,
  faChevronUp,
  faEnvelope,
  faPhone,
  faComments,
  faBook,
  faTicketAlt,
  faUser,
  faCog,
  faCreditCard,
  faPlane,
  faHotel,
  faCar,
  faUtensils,
  faHiking,
  faShieldAlt,
  faGlobe,
  faClock,
  faCheckCircle,
  faExclamationCircle,
  faInfoCircle,
  faArrowRight,
  faHeart
} from '@fortawesome/free-solid-svg-icons';

const Support = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Sample FAQ data
  const faqs = [
    {
      id: 1,
      question: 'How do I book a hotel?',
      answer: 'To book a hotel, navigate to the Hotels section, search for your desired destination and dates, select a hotel from the results, choose your room type, and proceed to checkout. You can pay securely using credit card or PayPal.',
      category: 'booking'
    },
    {
      id: 2,
      question: 'Can I cancel my booking?',
      answer: 'Yes, you can cancel your booking depending on the cancellation policy of the specific hotel or service. Most bookings offer free cancellation up to 24-48 hours before check-in. Check your booking confirmation for specific details.',
      category: 'booking'
    },
    {
      id: 3,
      question: 'How do I search for flights?',
      answer: 'Go to the Flights section, enter your departure and arrival cities, select your travel dates and number of passengers, then click Search. You can filter results by price, duration, airline, and number of stops.',
      category: 'flights'
    },
    {
      id: 4,
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers. All payments are processed securely using industry-standard encryption.',
      category: 'payment'
    },
    {
      id: 5,
      question: 'How do I contact customer support?',
      answer: 'You can reach our customer support team through email at support@tourism.com, by phone at +1-800-TOURISM, or through our live chat feature available 24/7. We typically respond within 2-4 hours.',
      category: 'support'
    },
    {
      id: 6,
      question: 'Is my personal information secure?',
      answer: 'Yes, we take your privacy and security seriously. All personal data is encrypted using SSL technology, and we never share your information with third parties without your consent. Read our Privacy Policy for more details.',
      category: 'security'
    },
    {
      id: 7,
      question: 'How do I book an activity or tour?',
      answer: 'Browse our Activities section, filter by destination and category, select your preferred activity, choose the date and number of participants, and complete the booking. You\'ll receive a confirmation email with all the details.',
      category: 'activities'
    },
    {
      id: 8,
      question: 'Can I rent a car through your platform?',
      answer: 'Yes! Visit our Transportation section to search for car rentals. Enter your pickup and drop-off locations and dates, compare prices from different rental companies, and book directly through our platform.',
      category: 'transportation'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Topics', icon: faQuestionCircle },
    { id: 'booking', name: 'Bookings', icon: faTicketAlt },
    { id: 'flights', name: 'Flights', icon: faPlane },
    { id: 'payment', name: 'Payment', icon: faCreditCard },
    { id: 'support', name: 'Support', icon: faComments },
    { id: 'security', name: 'Security', icon: faShieldAlt },
    { id: 'activities', name: 'Activities', icon: faHiking },
    { id: 'transportation', name: 'Transportation', icon: faCar }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you for your message! We will get back to you within 24 hours.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <FontAwesomeIcon icon={faQuestionCircle} className="text-5xl mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">How can we help you?</h1>
          <p className="text-xl mb-8">Find answers to your questions or contact our support team</p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Quick Help Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-lg transition">
            <FontAwesomeIcon icon={faBook} className="text-3xl text-teal-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">Help Center</h3>
            <p className="text-sm text-gray-600">Browse our comprehensive guides</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-lg transition">
            <FontAwesomeIcon icon={faComments} className="text-3xl text-teal-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">Live Chat</h3>
            <p className="text-sm text-gray-600">Chat with our support team</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-lg transition">
            <FontAwesomeIcon icon={faEnvelope} className="text-3xl text-teal-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">Email Support</h3>
            <p className="text-sm text-gray-600">support@tourism.com</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-lg transition">
            <FontAwesomeIcon icon={faPhone} className="text-3xl text-teal-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">Phone Support</h3>
            <p className="text-sm text-gray-600">+1-800-TOURISM</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
                    selectedCategory === cat.id
                      ? 'bg-teal-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <FontAwesomeIcon icon={cat.icon} />
                  {cat.name}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="space-y-4">
              {filteredFaqs.map((faq) => (
                <div key={faq.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
                  >
                    <span className="font-medium text-gray-800">{faq.question}</span>
                    <FontAwesomeIcon
                      icon={expandedFaq === faq.id ? faChevronUp : faChevronDown}
                      className="text-gray-400"
                    />
                  </button>
                  {expandedFaq === faq.id && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredFaqs.length === 0 && (
              <div className="text-center py-8">
                <FontAwesomeIcon icon={faSearch} className="text-4xl text-gray-300 mb-3" />
                <p className="text-gray-500">No results found for your search</p>
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Contact Us</h2>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select
                    name="subject"
                    value={contactForm.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="">Select a topic</option>
                    <option value="booking">Booking Issue</option>
                    <option value="payment">Payment Problem</option>
                    <option value="cancellation">Cancellation Request</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white py-2 rounded-lg font-medium hover:bg-teal-700 transition"
                >
                  Send Message
                </button>
              </form>

              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-800 mb-3">Other Ways to Reach Us</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-600">
                    <FontAwesomeIcon icon={faEnvelope} className="text-teal-600" />
                    <span>support@tourism.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <FontAwesomeIcon icon={faPhone} className="text-teal-600" />
                    <span>+1-800-TOURISM</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <FontAwesomeIcon icon={faClock} className="text-teal-600" />
                    <span>24/7 Support Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Topics */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Popular Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/bookings" className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
              <FontAwesomeIcon icon={faTicketAlt} className="text-2xl text-teal-600 mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Manage Bookings</h3>
              <p className="text-sm text-gray-600">View, modify, or cancel your reservations</p>
            </Link>
            <Link to="/profile" className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
              <FontAwesomeIcon icon={faUser} className="text-2xl text-teal-600 mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Account Settings</h3>
              <p className="text-sm text-gray-600">Update your profile and preferences</p>
            </Link>
            <Link to="/wishlist" className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
              <FontAwesomeIcon icon={faHeart} className="text-2xl text-teal-600 mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Saved Items</h3>
              <p className="text-sm text-gray-600">View your wishlist and favorites</p>
            </Link>
            <Link to="/travel-guides" className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
              <FontAwesomeIcon icon={faGlobe} className="text-2xl text-teal-600 mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Travel Guides</h3>
              <p className="text-sm text-gray-600">Tips and inspiration for your trips</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
