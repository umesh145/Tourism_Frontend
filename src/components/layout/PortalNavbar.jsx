import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faChevronDown,
  faRightFromBracket,
  faUserCircle,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/AuthContext';

const activeItemClass = 'bg-white text-slate-900 shadow-sm';
const defaultItemClass = 'text-white/90 hover:bg-white/15';

const DesktopDropdown = ({ menu, openMenu, setOpenMenu }) => {
  const isOpen = openMenu === menu.key;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpenMenu(isOpen ? '' : menu.key)}
        className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold transition ${
          isOpen ? 'bg-white text-slate-900' : 'text-white hover:bg-white/10'
        }`}
      >
        {menu.icon && <FontAwesomeIcon icon={menu.icon} className="text-xs" />}
        <span>{menu.label}</span>
        <FontAwesomeIcon icon={faChevronDown} className={`text-[10px] transition ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-12 z-50 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
          {menu.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setOpenMenu('')}
              className={({ isActive }) =>
                `mb-1 flex gap-3 rounded-xl px-3 py-3 transition last:mb-0 ${
                  isActive ? 'bg-cyan-50 text-cyan-900' : 'hover:bg-slate-50'
                }`
              }
            >
              <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                {item.icon && <FontAwesomeIcon icon={item.icon} className="text-xs" />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-slate-900">{item.label}</span>
                <span className="block text-xs text-slate-600">{item.description}</span>
              </span>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

const PortalNavbar = ({
  title,
  menus = [],
  accentClass = 'bg-slate-900',
  profilePath = '/',
  homePath = '/'
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  const displayName = useMemo(
    () => [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'Account',
    [user]
  );

  useEffect(() => {
    const handler = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpenMenu('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={`sticky top-0 z-50 border-b border-white/15 ${accentClass}`} ref={wrapperRef}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link to={homePath} className="flex items-center gap-2 rounded-xl px-2 py-1 text-white hover:bg-white/10">
            <img src="/tourism.svg" alt="Tourism" className="h-8 w-8" />
            <span className="text-base font-black tracking-wide">Tourism</span>
          </Link>
          <span className="hidden rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white md:inline">
            {title}
          </span>
        </div>

        <nav className="hidden items-center gap-2 lg:flex">
          {menus.map((menu) => (
            <DesktopDropdown key={menu.key} menu={menu} openMenu={openMenu} setOpenMenu={setOpenMenu} />
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <NavLink
            to={profilePath}
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                isActive ? activeItemClass : defaultItemClass
              }`
            }
          >
            <FontAwesomeIcon icon={faUserCircle} className="mr-2" />
            {displayName}
          </NavLink>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-900 hover:bg-slate-100"
          >
            <FontAwesomeIcon icon={faRightFromBracket} className="mr-2" />
            Logout
          </button>
        </div>

        <button
          type="button"
          className="rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-white lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <FontAwesomeIcon icon={mobileOpen ? faXmark : faBars} className="mr-2" />
          Menu
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 px-4 py-4 lg:hidden">
          <div className="space-y-3">
            {menus.map((menu) => (
              <div key={menu.key} className="rounded-2xl border border-white/10 bg-white/5 p-2">
                <p className="px-2 pb-2 pt-1 text-xs font-bold uppercase tracking-wide text-white/80">
                  {menu.label}
                </p>
                {menu.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `mb-1 flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition last:mb-0 ${
                        isActive ? 'bg-white text-slate-900' : 'text-white/90 hover:bg-white/10'
                      }`
                    }
                  >
                    {item.icon && <FontAwesomeIcon icon={item.icon} className="text-xs" />}
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              to={profilePath}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-white/25 px-3 py-2 text-center text-sm font-semibold text-white"
            >
              Profile
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-900"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default PortalNavbar;
