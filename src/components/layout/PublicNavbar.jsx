import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faBed,
  faBolt,
  faChevronDown,
  faCompass,
  faGlobe,
  faPaperPlane,
  faRoute,
  faShieldHeart,
  faSquarePhone,
  faUserPlus,
  faUtensils,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/AuthContext';
import { getRoleHomePath } from '../../utils/roleRouting';

const menus = [
  {
    key: 'discover',
    label: 'Discover',
    icon: faCompass,
    items: [
      {
        to: '/destinations',
        label: 'Destinations',
        description: 'Handpicked places for every style',
        icon: faGlobe
      },
      {
        to: '/travel-guides',
        label: 'Travel Guides',
        description: 'Expert tips from verified guides',
        icon: faRoute
      },
      {
        to: '/weather',
        label: 'Weather',
        description: 'Trip weather insights before you go',
        icon: faBolt
      }
    ]
  },
  {
    key: 'services',
    label: 'Services',
    icon: faPaperPlane,
    items: [
      {
        to: '/hotels',
        label: 'Hotels',
        description: 'Compare top stays and room options',
        icon: faBed
      },
      {
        to: '/flights',
        label: 'Flights',
        description: 'Search routes and flight schedules',
        icon: faPaperPlane
      },
      {
        to: '/activities',
        label: 'Activities',
        description: 'Book experiences and tours',
        icon: faCompass
      },
      {
        to: '/restaurants',
        label: 'Restaurants',
        description: 'Find trusted food recommendations',
        icon: faUtensils
      },
      {
        to: '/transportation',
        label: 'Transportation',
        description: 'Local transport, rentals, and transfers',
        icon: faRoute
      }
    ]
  },
  {
    key: 'company',
    label: 'Company',
    icon: faShieldHeart,
    items: [
      {
        to: '/about',
        label: 'About',
        description: 'Our mission and travel values',
        icon: faShieldHeart
      },
      {
        to: '/support',
        label: 'Support',
        description: 'Get help from our team',
        icon: faShieldHeart
      },
      {
        to: '/contact',
        label: 'Contact',
        description: 'Talk to us for custom planning',
        icon: faSquarePhone
      }
    ]
  }
];

const PublicNavbar = () => {
  const [openMenu, setOpenMenu] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handler = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpenMenu('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur" ref={wrapperRef}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-slate-100">
          <img src="/tourism.svg" alt="Tourism" className="h-9 w-9" />
          <span className="text-lg font-black tracking-tight text-slate-900">Tourism</span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {menus.map((menu) => {
            const isOpen = openMenu === menu.key;
            return (
              <div key={menu.key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? '' : menu.key)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isOpen ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <FontAwesomeIcon icon={menu.icon} className="text-xs" />
                  <span>{menu.label}</span>
                  <FontAwesomeIcon icon={faChevronDown} className={`text-[10px] transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-12 z-50 w-96 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
                    {menu.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenMenu('')}
                        className="mb-1 flex gap-3 rounded-xl px-3 py-3 transition last:mb-0 hover:bg-slate-50"
                      >
                        <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                          <FontAwesomeIcon icon={item.icon} className="text-xs" />
                        </span>
                        <span>
                          <span className="block text-sm font-bold text-slate-900">{item.label}</span>
                          <span className="block text-xs text-slate-600">{item.description}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {isAuthenticated ? (
            <Link
              to={getRoleHomePath(user)}
              className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-bold text-white hover:bg-teal-900"
            >
              Open Portal
            </Link>
          ) : (
            <>
              <Link to="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                Login
              </Link>
              <Link to="/register" className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-bold text-white hover:bg-teal-900">
                <FontAwesomeIcon icon={faUserPlus} className="mr-2 text-xs" />
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <FontAwesomeIcon icon={mobileOpen ? faXmark : faBars} className="mr-2" />
          Menu
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 px-4 py-4 lg:hidden">
          <div className="space-y-3">
            {menus.map((menu) => (
              <div key={menu.key} className="rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <p className="px-2 pb-1 text-xs font-bold uppercase tracking-wide text-slate-500">{menu.label}</p>
                {menu.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="mb-1 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition last:mb-0 hover:bg-white"
                  >
                    <FontAwesomeIcon icon={item.icon} className="text-xs text-slate-500" />
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {isAuthenticated ? (
              <Link
                to={getRoleHomePath(user)}
                onClick={() => setMobileOpen(false)}
                className="col-span-2 rounded-xl bg-teal-800 px-4 py-2 text-center text-sm font-bold text-white"
              >
                Open Portal
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-center text-sm font-semibold text-slate-700"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-teal-800 px-4 py-2 text-center text-sm font-bold text-white"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
