import { faBookOpen, faClipboardCheck, faHouseFlag, faIdBadge, faPenNib } from '@fortawesome/free-solid-svg-icons';
import PortalNavbar from './PortalNavbar';

const menus = [
  {
    key: 'workspace',
    label: 'Workspace',
    icon: faHouseFlag,
    items: [
      {
        to: '/guide',
        label: 'Guide Hub',
        description: 'Overview of your guide account and actions',
        icon: faHouseFlag,
        end: true
      },
      {
        to: '/guide/verification',
        label: 'Verification',
        description: 'Track admin review and guide approval',
        icon: faClipboardCheck
      }
    ]
  },
  {
    key: 'content',
    label: 'Content',
    icon: faBookOpen,
    items: [
      {
        to: '/guide/content',
        label: 'Content Studio',
        description: 'Create and manage travel guides',
        icon: faPenNib
      }
    ]
  }
];

const GuideNavbar = () => {
  return (
    <PortalNavbar
      title="Guide Portal"
      menus={menus}
      accentClass="bg-gradient-to-r from-cyan-950 via-sky-900 to-teal-900"
      profilePath="/guide/profile"
      homePath="/guide"
    />
  );
};

export default GuideNavbar;
