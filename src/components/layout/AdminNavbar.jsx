import {
  faChartColumn,
  faEnvelopeOpenText,
  faGlobeAsia,
  faPeopleArrowsLeftRight,
  faRoute,
  faUserCheck,
  faUsersGear
} from '@fortawesome/free-solid-svg-icons';
import PortalNavbar from './PortalNavbar';

const menus = [
  {
    key: 'control',
    label: 'Control',
    icon: faChartColumn,
    items: [
      {
        to: '/admin',
        label: 'Dashboard',
        description: 'Live overview of platform metrics',
        icon: faChartColumn,
        end: true
      },
      {
        to: '/admin/users',
        label: 'Users',
        description: 'Manage users, guides, and roles',
        icon: faUsersGear
      },
      {
        to: '/admin/guide-requests',
        label: 'Guide Requests',
        description: 'Approve or reject guide verification',
        icon: faUserCheck
      }
    ]
  },
  {
    key: 'operations',
    label: 'Operations',
    icon: faRoute,
    items: [
      {
        to: '/admin/destinations',
        label: 'Destinations',
        description: 'Maintain destination catalog and media',
        icon: faGlobeAsia
      },
      {
        to: '/admin/trips',
        label: 'Trips',
        description: 'Monitor traveler trip activity',
        icon: faRoute
      },
      {
        to: '/admin/contacts',
        label: 'Contacts',
        description: 'Handle incoming support and inquiries',
        icon: faPeopleArrowsLeftRight
      },
      {
        to: '/admin/email',
        label: 'Email Center',
        description: 'Send announcements and notifications',
        icon: faEnvelopeOpenText
      }
    ]
  }
];

const AdminNavbar = () => {
  return (
    <PortalNavbar
      title="Admin Control"
      menus={menus}
      accentClass="bg-gradient-to-r from-rose-950 via-red-900 to-orange-900"
      profilePath="/admin/profile"
      homePath="/admin"
    />
  );
};

export default AdminNavbar;
