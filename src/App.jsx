import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import PublicLayout from './components/layout/PublicLayout';
import AuthLayout from './components/layout/AuthLayout';
import RoleLayout from './components/layout/RoleLayout';
import TravelerNavbar from './components/layout/TravelerNavbar';
import GuideNavbar from './components/layout/GuideNavbar';
import AdminNavbar from './components/layout/AdminNavbar';
import SuperAdminNavbar from './components/layout/SuperAdminNavbar';
import RequireRole from './components/routing/RequireRole';
import RolePortalRedirect from './components/routing/RolePortalRedirect';
import RoleProfileRedirect from './components/routing/RoleProfileRedirect';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import VerifyEmail from './pages/auth/VerifyEmail';
import ResendVerification from './pages/auth/ResendVerification';
import ResetPassword from './pages/auth/ResetPassword';
import Profile from './pages/user/Profile';
import MyTrips from './pages/user/MyTrips';
import CreateTrip from './pages/user/CreateTrip';
import TravelerDashboard from './pages/portal/TravelerDashboard';
import GuideDashboard from './pages/portal/GuideDashboard';
import GuideVerificationCenter from './pages/guide/GuideVerificationCenter';
import GuideContentStudio from './pages/guide/GuideContentStudio';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import Hotels from './pages/services/Hotels';
import HotelDetail from './pages/HotelDetail';
import Flights from './pages/services/Flights';
import Activities from './pages/services/Activities';
import ActivityDetail from './pages/services/ActivityDetail';
import Restaurants from './pages/services/Restaurants';
import RestaurantDetail from './pages/services/RestaurantDetail';
import Transportation from './pages/services/Transportation';
import TransportationDetail from './pages/services/TransportationDetail';
import Bookings from './pages/Bookings';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import TravelGuides from './pages/travel-guides/TravelGuides';
import TravelGuideDetail from './pages/travel-guides/TravelGuideDetail';
import Support from './pages/Support';
import Weather from './pages/weather/Weather';
import NotFound from './pages/NotFound';
import Careers from './pages/info/Careers';
import Press from './pages/info/Press';
import Blog from './pages/info/Blog';
import HelpCenter from './pages/info/HelpCenter';
import PrivacyPolicy from './pages/info/PrivacyPolicy';
import TermsOfService from './pages/info/TermsOfService';
import PopularDestinations from './pages/info/PopularDestinations';
import TripPlanning from './pages/info/TripPlanning';
import TravelTips from './pages/info/TravelTips';
import Dashboard from './pages/admin/Dashboard';
import Users from './pages/admin/Users';
import AdminDestinations from './pages/admin/Destinations';
import Trips from './pages/admin/Trips';
import Contacts from './pages/admin/Contacts';
import GuideRequests from './pages/admin/GuideRequests';
import EmailCenter from './pages/admin/EmailCenter';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/hotels/:id" element={<HotelDetail />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/activities/:id" element={<ActivityDetail />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/restaurants/:id" element={<RestaurantDetail />} />
            <Route path="/transportation" element={<Transportation />} />
            <Route path="/transportation/:id" element={<TransportationDetail />} />
            <Route path="/travel-guides" element={<TravelGuides />} />
            <Route path="/travel-guides/:id" element={<TravelGuideDetail />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/support" element={<Support />} />
            <Route path="/help-center" element={<HelpCenter />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/press" element={<Press />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/popular-destinations" element={<PopularDestinations />} />
            <Route path="/trip-planning" element={<TripPlanning />} />
            <Route path="/travel-tips" element={<TravelTips />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/help" element={<Navigate to="/help-center" replace />} />
            <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/terms" element={<Navigate to="/terms-of-service" replace />} />
            <Route path="/guides" element={<Navigate to="/travel-guides" replace />} />
            <Route path="/plan" element={<Navigate to="/trip-planning" replace />} />
            <Route path="/tips" element={<Navigate to="/travel-tips" replace />} />
          </Route>

          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/auth/verify-email" element={<VerifyEmail />} />
            <Route path="/auth/resend-verification" element={<ResendVerification />} />
          </Route>
          <Route path="/verify-email" element={<Navigate to="/auth/verify-email" replace />} />

          <Route
            path="/traveler"
            element={
              <RequireRole roles={['user']}>
                <RoleLayout navbar={<TravelerNavbar />} />
              </RequireRole>
            }
          >
            <Route index element={<TravelerDashboard />} />
            <Route path="trips" element={<MyTrips />} />
            <Route path="trips/new" element={<CreateTrip />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route
            path="/guide"
            element={
              <RequireRole roles={['guide']}>
                <RoleLayout navbar={<GuideNavbar />} />
              </RequireRole>
            }
          >
            <Route index element={<GuideDashboard />} />
            <Route path="verification" element={<GuideVerificationCenter />} />
            <Route path="content" element={<GuideContentStudio />} />
            <Route path="travel-guides" element={<GuideContentStudio />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route
            path="/admin"
            element={
              <RequireRole roles={['admin']}>
                <RoleLayout navbar={<AdminNavbar />} />
              </RequireRole>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="guide-requests" element={<GuideRequests />} />
            <Route path="destinations" element={<AdminDestinations />} />
            <Route path="trips" element={<Trips />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="email" element={<EmailCenter />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route
            path="/super-admin"
            element={
              <RequireRole roles={['superadmin']}>
                <RoleLayout navbar={<SuperAdminNavbar />} />
              </RequireRole>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="guide-requests" element={<GuideRequests />} />
            <Route path="destinations" element={<AdminDestinations />} />
            <Route path="trips" element={<Trips />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="email" element={<EmailCenter />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route path="/dashboard" element={<RolePortalRedirect />} />
          <Route path="/profile" element={<RoleProfileRedirect />} />
          <Route
            path="/my-trips"
            element={
              <RequireRole roles={['user']}>
                <Navigate to="/traveler/trips" replace />
              </RequireRole>
            }
          />
          <Route
            path="/create-trip"
            element={
              <RequireRole roles={['user']}>
                <Navigate to="/traveler/trips/new" replace />
              </RequireRole>
            }
          />
          <Route
            path="/bookings"
            element={
              <RequireRole roles={['user']}>
                <Navigate to="/traveler/bookings" replace />
              </RequireRole>
            }
          />
          <Route
            path="/wishlist"
            element={
              <RequireRole roles={['user']}>
                <Navigate to="/traveler/wishlist" replace />
              </RequireRole>
            }
          />
          <Route
            path="/portal"
            element={<RolePortalRedirect />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>

        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </Router>
    </AuthProvider>
  );
};

export default App;
