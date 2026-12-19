import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSun,
  faCloud,
  faCloudRain,
  faSnowflake,
  faWind,
  faTint,
  faMapMarkerAlt,
  faSearch,
  faCalendar,
  faClock,
  faEye,
  faUmbrella,
  faBolt,
  faSmog,
  faPlaneDeparture,
  faCloudSun,
  faStar,
  faCloudBolt,
  faDroplet,
  faThermometerHalf,
  faCloudMoon,
  faMoon,
  faTemperatureHigh,
  faWater
} from '@fortawesome/free-solid-svg-icons';

const Weather = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cities, setCities] = useState([]);
  const [activeTab, setActiveTab] = useState('forecast');
  const [timeOfDay, setTimeOfDay] = useState('day');

  useEffect(() => {
    // Determine time of day
    const hour = new Date().getHours();
    setTimeOfDay(hour >= 6 && hour < 18 ? 'day' : 'night');
    
    fetchWeatherData();
  }, []);

  const fetchWeatherData = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/weather`);
      setCities(res.data.weather);
      if (res.data.weather.length > 0) {
        setSelectedCity(res.data.weather[0]);
        setForecast(res.data.weather[0].forecast);
      }
    } catch (error) {
      console.error('Error fetching weather data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setForecast(city.forecast);
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      'Sunny': timeOfDay === 'day' ? faSun : faMoon,
      'Partly Cloudy': timeOfDay === 'day' ? faCloudSun : faCloudMoon,
      'Cloudy': faCloud,
      'Rainy': faCloudRain,
      'Snowy': faSnowflake,
      'Windy': faWind,
      'Stormy': faCloudBolt,
      'Foggy': faSmog
    };
    return icons[condition] || (timeOfDay === 'day' ? faSun : faMoon);
  };

  const getWeatherGradient = (condition, time) => {
    const isNight = time === 'night';
    const gradients = {
      'Sunny': isNight 
        ? 'from-indigo-900 via-purple-900 to-slate-900' 
        : 'from-amber-400 via-orange-500 to-cyan-400',
      'Partly Cloudy': isNight 
        ? 'from-indigo-800 via-purple-800 to-blue-900' 
        : 'from-sky-400 via-blue-500 to-indigo-500',
      'Cloudy': isNight 
        ? 'from-slate-700 via-gray-800 to-slate-900' 
        : 'from-gray-400 via-gray-500 to-slate-600',
      'Rainy': isNight 
        ? 'from-blue-900 via-indigo-900 to-purple-900' 
        : 'from-blue-600 via-cyan-700 to-blue-800',
      'Snowy': isNight 
        ? 'from-blue-300 via-indigo-400 to-purple-500' 
        : 'from-cyan-200 via-blue-300 to-blue-500',
      'Windy': isNight 
        ? 'from-teal-900 via-cyan-900 to-blue-900' 
        : 'from-teal-400 via-cyan-500 to-blue-500',
      'Stormy': isNight 
        ? 'from-purple-900 via-indigo-900 to-gray-900' 
        : 'from-purple-700 via-indigo-800 to-purple-900',
      'Foggy': isNight 
        ? 'from-gray-700 via-slate-800 to-zinc-900' 
        : 'from-gray-400 via-slate-500 to-gray-600'
    };
    return gradients[condition] || (isNight 
      ? 'from-indigo-900 via-purple-900 to-slate-900' 
      : 'from-amber-400 via-orange-500 to-cyan-400');
  };

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    city.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDayName = (index) => {
    const days = ['Today', 'Tomorrow', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days[index] || `Day ${index + 1}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900">
        <div className="text-center">
          <div className="relative mb-4">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-white/30 border-t-white mx-auto"></div>
            <FontAwesomeIcon icon={faCloud} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-xl" />
          </div>
          <p className="text-white/80 text-lg font-medium">Loading weather data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getWeatherGradient(selectedCity?.current?.condition || 'Sunny', timeOfDay)} transition-all duration-700`}>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        {timeOfDay === 'day' && (
          <div className="absolute top-10 right-20 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        )}
      </div>

      {/* Header */}
      <div className="relative bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <FontAwesomeIcon icon={timeOfDay === 'day' ? faSun : faMoon} className="text-3xl text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Weather</h1>
                <p className="text-white/70">Plan your perfect trip</p>
              </div>
            </div>
            
            {/* Search Box */}
            <div className="relative w-full md:w-80">
              <div className="absolute inset-0 bg-white/10 rounded-xl backdrop-blur-sm"></div>
              <div className="relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
                <input
                  type="text"
                  placeholder="Search city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-transparent text-white placeholder-white/50 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* City Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {filteredCities.map((city) => (
            <button
              key={city.id}
              onClick={() => handleCitySelect(city)}
              className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCity?.id === city.id
                  ? 'bg-white text-indigo-600 shadow-xl'
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm border border-white/10'
              }`}
            >
              <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2 text-xs opacity-70" />
              {city.name}
            </button>
          ))}
        </div>

        {selectedCity && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Weather Card */}
            <div className="lg:col-span-8 space-y-6">
              {/* Current Weather Hero */}
              <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                  <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 mb-2 text-white/70">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="text-sm" />
                      <span className="font-medium">{selectedCity.name}, {selectedCity.country}</span>
                    </div>
                    <div className="text-8xl md:text-9xl font-bold text-white tracking-tighter">
                      {selectedCity.current.temp}°
                    </div>
                    <div className="text-3xl text-white/90 font-medium mt-2">{selectedCity.current.condition}</div>
                    <div className="text-white/60 mt-2 flex items-center justify-center md:justify-start gap-2">
                      <FontAwesomeIcon icon={faThermometerHalf} />
                      Feels like {selectedCity.current.feelsLike}°C
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="text-[150px] leading-none text-white/80 drop-shadow-2xl">
                        <FontAwesomeIcon 
                          icon={getWeatherIcon(selectedCity.current.condition)}
                          className="animate-pulse"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weather Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                  {[
                    { icon: faTint, label: 'Humidity', value: `${selectedCity.current.humidity}%`, color: 'from-cyan-500 to-blue-500' },
                    { icon: faWind, label: 'Wind', value: `${selectedCity.current.wind} km/h`, color: 'from-teal-500 to-green-500' },
                    { icon: faSun, label: 'UV Index', value: selectedCity.current.uv, color: 'from-yellow-500 to-orange-500' },
                    { icon: faEye, label: 'Visibility', value: `${selectedCity.current.visibility} km`, color: 'from-purple-500 to-pink-500' }
                  ].map((item, index) => (
                    <div key={index} className={`bg-gradient-to-br ${item.color} p-4 rounded-2xl text-center shadow-lg`}>
                      <FontAwesomeIcon icon={item.icon} className="text-white/80 text-xl mb-2" />
                      <div className="text-white/70 text-sm">{item.label}</div>
                      <div className="text-white font-bold text-2xl">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-2 flex gap-2 border border-white/10">
                <button
                  onClick={() => setActiveTab('forecast')}
                  className={`flex-1 py-4 px-6 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === 'forecast' 
                      ? 'bg-white text-indigo-600 shadow-lg transform scale-[1.02]' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <FontAwesomeIcon icon={faCalendar} className="mr-2" />
                  7-Day Forecast
                </button>
                <button
                  onClick={() => setActiveTab('tips')}
                  className={`flex-1 py-4 px-6 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === 'tips' 
                      ? 'bg-white text-indigo-600 shadow-lg transform scale-[1.02]' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <FontAwesomeIcon icon={faStar} className="mr-2" />
                  Travel Tips
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'forecast' && (
                <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 border border-white/20 shadow-xl">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <FontAwesomeIcon icon={faCalendar} className="text-yellow-400" />
                    7-Day Forecast
                  </h3>
                  <div className="grid grid-cols-7 gap-3">
                    {forecast.map((day, index) => (
                      <div 
                        key={index} 
                        className={`text-center p-4 rounded-2xl transition-all duration-300 hover:scale-105 ${
                          index === 0 ? 'bg-white/30 shadow-lg' : 'hover:bg-white/10'
                        }`}
                      >
                        <div className="text-white/70 font-medium mb-3">{getDayName(index)}</div>
                        <FontAwesomeIcon 
                          icon={getWeatherIcon(day.condition)} 
                          className="text-4xl text-white mb-3 drop-shadow-lg"
                        />
                        <div className="text-white font-bold text-2xl">{day.temp}°</div>
                        <div className="text-white/60 text-sm mt-1">{day.condition}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'tips' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedCity.current.temp > 30 && (
                    <div className="bg-gradient-to-br from-orange-500/30 to-red-500/30 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-yellow-400/30 rounded-full p-2">
                          <FontAwesomeIcon icon={faSun} className="text-yellow-300 text-xl" />
                        </div>
                        <h4 className="text-white font-semibold">Hot Weather Alert</h4>
                      </div>
                      <p className="text-white/70 text-sm">Stay hydrated and wear sunscreen. Best to explore early morning or evening.</p>
                    </div>
                  )}
                  {selectedCity.current.temp < 10 && (
                    <div className="bg-gradient-to-br from-blue-500/30 to-cyan-500/30 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-blue-400/30 rounded-full p-2">
                          <FontAwesomeIcon icon={faSnowflake} className="text-blue-300 text-xl" />
                        </div>
                        <h4 className="text-white font-semibold">Cold Weather</h4>
                      </div>
                      <p className="text-white/70 text-sm">Pack warm layers and waterproof clothing. Check for flight delays.</p>
                    </div>
                  )}
                  {selectedCity.current.condition === 'Rainy' && (
                    <div className="bg-gradient-to-br from-indigo-500/30 to-purple-500/30 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-blue-400/30 rounded-full p-2">
                          <FontAwesomeIcon icon={faCloudRain} className="text-blue-300 text-xl" />
                        </div>
                        <h4 className="text-white font-semibold">Rainy Conditions</h4>
                      </div>
                      <p className="text-white/70 text-sm">Bring an umbrella and waterproof gear. Indoor activities recommended.</p>
                    </div>
                  )}
                  {selectedCity.current.uv > 6 && (
                    <div className="bg-gradient-to-br from-amber-500/30 to-yellow-500/30 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-orange-400/30 rounded-full p-2">
                          <FontAwesomeIcon icon={faSun} className="text-orange-300 text-xl" />
                        </div>
                        <h4 className="text-white font-semibold">High UV Index</h4>
                      </div>
                      <p className="text-white/70 text-sm">Wear protective clothing and seek shade during midday hours.</p>
                    </div>
                  )}
                  <div className="bg-gradient-to-br from-green-500/30 to-teal-500/30 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-green-400/30 rounded-full p-2">
                        <FontAwesomeIcon icon={faPlaneDeparture} className="text-green-300 text-xl" />
                      </div>
                      <h4 className="text-white font-semibold">Best Time to Travel</h4>
                    </div>
                    <p className="text-white/70 text-sm">Check our destinations page for the best places to visit this season.</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/30 to-pink-500/30 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-purple-400/30 rounded-full p-2">
                        <FontAwesomeIcon icon={faDroplet} className="text-purple-300 text-xl" />
                      </div>
                      <h4 className="text-white font-semibold">Humidity Note</h4>
                    </div>
                    <p className="text-white/70 text-sm">Current humidity is {selectedCity.current.humidity}%. Stay comfortable!</p>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* Best Time to Visit */}
              <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 border border-white/20 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FontAwesomeIcon icon={faCalendar} className="text-yellow-400" />
                  Best Time to Visit
                </h3>
                <div className="space-y-3">
                  {[
                    { season: 'Spring', months: 'Mar - May', icon: faCloudSun, color: 'text-green-400', bg: 'from-green-500/20 to-emerald-500/20' },
                    { season: 'Summer', months: 'Jun - Aug', icon: faSun, color: 'text-yellow-400', bg: 'from-yellow-500/20 to-orange-500/20' },
                    { season: 'Autumn', months: 'Sep - Nov', icon: faWind, color: 'text-orange-400', bg: 'from-orange-500/20 to-red-500/20' },
                    { season: 'Winter', months: 'Dec - Feb', icon: faSnowflake, color: 'text-blue-400', bg: 'from-blue-500/20 to-cyan-500/20' }
                  ].map((item, index) => (
                    <div key={index} className={`flex items-center justify-between p-3 bg-gradient-to-r ${item.bg} rounded-xl`}>
                      <div className="flex items-center gap-3">
                        <FontAwesomeIcon icon={item.icon} className={item.color} />
                        <span className="text-white font-medium">{item.season}</span>
                      </div>
                      <span className="text-white/60 text-sm">{item.months}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 border border-white/20 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <Link 
                    to="/destinations" 
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-xl hover:from-red-500/30 hover:to-orange-500/30 transition"
                  >
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-red-400" />
                    <span className="text-white">Explore Destinations</span>
                  </Link>
                  <Link 
                    to="/activities" 
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl hover:from-purple-500/30 hover:to-pink-500/30 transition"
                  >
                    <FontAwesomeIcon icon={faCalendar} className="text-purple-400" />
                    <span className="text-white">Book Activities</span>
                  </Link>
                  <Link 
                    to="/hotels" 
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl hover:from-blue-500/30 hover:to-cyan-500/30 transition"
                  >
                    <FontAwesomeIcon icon={faCloud} className="text-blue-400" />
                    <span className="text-white">Find Hotels</span>
                  </Link>
                  <Link 
                    to="/flights" 
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-xl hover:from-green-500/30 hover:to-teal-500/30 transition"
                  >
                    <FontAwesomeIcon icon={faPlaneDeparture} className="text-green-400" />
                    <span className="text-white">Flight Booking</span>
                  </Link>
                </div>
              </div>

              {/* Today's Overview */}
              <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 border border-white/20 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FontAwesomeIcon icon={faClock} className="text-indigo-400" />
                  Today Overview
                </h3>
                <div className="text-center py-4">
                  <div className="text-white/70 text-sm mb-2">Current Condition</div>
                  <div className="text-4xl font-bold text-white mb-1">{selectedCity.current.condition}</div>
                  <div className="text-white/60 text-sm">{selectedCity.current.temp}°C • {selectedCity.current.humidity}% humidity</div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-3 text-center">
                    <FontAwesomeIcon icon={faWater} className="text-cyan-400 mb-1" />
                    <div className="text-white/60 text-xs">Humidity</div>
                    <div className="text-white font-bold">{selectedCity.current.humidity}%</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 text-center">
                    <FontAwesomeIcon icon={faWind} className="text-teal-400 mb-1" />
                    <div className="text-white/60 text-xs">Wind</div>
                    <div className="text-white font-bold">{selectedCity.current.wind} km/h</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;