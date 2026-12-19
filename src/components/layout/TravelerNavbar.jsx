import { faCalendarPlus, faChartPie, faHeart, faMap, faUser, faSuitcase } from '@fortawesome/free-solid-svg-icons';
import PortalNavbar from './PortalNavbar';

const menus = [
  {
    key: 'overview',
    label: 'Overview',
    icon: faChartPie,
    items: [
      {
        to: '/traveler',
        label: 'Dashboard',
        description: 'Your travel summary and quick actions',
        icon: faChartPie,
        end: true
      },
      {
        to: '/traveler/bookings',
        label: 'Bookings',
        description: 'Track reservation status and confirmations',
        icon: faSuitcase
      }
    ]
  },
  {
    key: 'planning',
    label: 'Planning',
    icon: faMap,
    items: [
      {
        to: '/traveler/trips',
        label: 'My Trips',
        description: 'Manage itineraries and travel dates',
        icon: faMap
      },
      {
        to: '/traveler/trips/new',
        label: 'Create Trip',
        description: 'Build a new travel plan in minutes',
        icon: faCalendarPlus
      },
      {
        to: '/traveler/wishlist',
        label: 'Wishlist',
        description: 'Save places and services for later',
        icon: faHeart
      }
    ]
  }
];

const TravelerNavbar = () => {
  return (
    <PortalNavbar
      title="Traveler Portal"
      menus={menus}
      accentClass="bg-gradient-to-r from-teal-900 via-cyan-900 to-slate-900"
      profilePath="/traveler/profile"
      homePath="/traveler"
    />
  );
};

export default TravelerNavbar;
