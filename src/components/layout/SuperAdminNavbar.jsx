import {
  faBuildingShield,
  faChartLine,
  faEnvelopeOpenText,
  faGlobeAsia,
  faRoute,
  faUserShield,
  faUsersGear
} from '@fortawesome/free-solid-svg-icons';
import PortalNavbar from './PortalNavbar';

const menus = [
  {
    key: 'command',
    label: 'Command',
    icon: faBuildingShield,
    items: [
      {
        to: '/super-admin',
        label: 'Command Center',
        description: 'Top-level oversight and key KPIs',
        icon: faChartLine,
        end: true
      },
      {
        to: '/super-admin/users',
        label: 'Users & Roles',
        description: 'Global role and access governance',
        icon: faUsersGear
      },
      {
        to: '/super-admin/guide-requests',
        label: 'Guide Requests',
        description: 'Final review for guide approval',
        icon: faUserShield
      }
    ]
  },
  {
    key: 'platform',
    label: 'Platform',
    icon: faGlobeAsia,
    items: [
      {
        to: '/super-admin/destinations',
        label: 'Destinations',
        description: 'Control destination inventory',
        icon: faGlobeAsia
      },
      {
        to: '/super-admin/trips',
        label: 'Trips',
        description: 'Inspect all traveler trip activity',
        icon: faRoute
      },
      {
        to: '/super-admin/contacts',
        label: 'Contacts',
        description: 'Review support communication',
        icon: faBuildingShield
      },
      {
        to: '/super-admin/email',
        label: 'Email Center',
        description: 'Send role-targeted broadcast messages',
        icon: faEnvelopeOpenText
      }
    ]
  }
];

const SuperAdminNavbar = () => {
  return (
    <PortalNavbar
      title="Super Admin"
      menus={menus}
      accentClass="bg-gradient-to-r from-slate-950 via-indigo-950 to-violet-950"
      profilePath="/super-admin/profile"
      homePath="/super-admin"
    />
  );
};

export default SuperAdminNavbar;
