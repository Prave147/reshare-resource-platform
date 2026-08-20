import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { SIDEBAR_CATEGORIES } from '../../config/categoryConfig';
import {
  LayoutDashboard,
  Compass,
  ChevronDown,
  Heart,
  ClipboardList,
  Truck,
  Bell,
  User,
  Settings,
  LogOut,
  X,
  Sparkles,
  Building2,
  Package,
  PlusCircle,
  BarChart3,
  ShieldAlert,
  FileText
} from 'lucide-react';

export const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Accordion open state for Categories section
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(true);

  // Active category slug from URL query
  const currentCategorySlug = location.pathname === '/explore' ? searchParams.get('category') : null;

  // Auto-expand categories if user is on /explore with a category param
  useEffect(() => {
    if (currentCategorySlug) {
      setIsCategoriesOpen(true);
    }
  }, [currentCategorySlug]);

  // Handle ESC key press to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen && setMobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, setMobileOpen]);

  const handleCategoryClick = (slug) => {
    navigate(`/explore?category=${slug}`);
    if (setMobileOpen) setMobileOpen(false);
  };

  const getDashboardPath = () => {
    switch (role) {
      case 'PROVIDER':
        return '/provider/dashboard';
      case 'NGO':
        return '/ngo/dashboard';
      case 'DELIVERY_PARTNER':
        return '/delivery/dashboard';
      case 'ADMIN':
        return '/admin/dashboard';
      case 'INDIVIDUAL':
      default:
        return '/app/dashboard';
    }
  };

  const getDeliveriesPath = () => {
    switch (role) {
      case 'DELIVERY_PARTNER':
        return '/delivery/tasks';
      case 'PROVIDER':
        return '/provider/pickups';
      case 'ADMIN':
        return '/admin/deliveries';
      default:
        return '/app/requests';
    }
  };

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full bg-slate-900 text-slate-300 w-64 border-r border-slate-800 flex-shrink-0 select-none">
      <div className="overflow-y-auto flex-1 custom-scrollbar">
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <NavLink to="/" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-slate-950 font-bold shadow-md shadow-emerald-500/20 flex-shrink-0">
              ♻️
            </div>
            <div className="min-w-0">
              <span className="text-lg font-extrabold tracking-tight text-white block truncate">
                Re<span className="text-emerald-400">Share</span>
              </span>
              <span className="block text-[9px] font-bold text-emerald-400 uppercase tracking-widest -mt-1 truncate">
                {role || 'COMMUNITY'} PORTAL
              </span>
            </div>
          </NavLink>

          {/* Close drawer button for mobile */}
          {setMobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg transition-colors flex-shrink-0"
              title="Close Navigation Menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Main Navigation Tree */}
        <nav className="p-3.5 space-y-1 text-xs font-medium">
          {/* 1. Dashboard */}
          <NavLink
            to={getDashboardPath()}
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                isActive
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Dashboard</span>
          </NavLink>

          {/* 2. Explore Resources */}
          <NavLink
            to="/explore"
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className={() =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                location.pathname === '/explore' && !currentCategorySlug
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`
            }
          >
            <Compass className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Explore Resources</span>
          </NavLink>

          {/* 3. CATEGORIES Accordion Section */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                currentCategorySlug
                  ? 'bg-slate-800/80 text-white font-bold'
                  : 'hover:bg-slate-800/60 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="font-bold tracking-wide truncate">Categories</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                  isCategoriesOpen ? 'transform rotate-180 text-emerald-400' : ''
                }`}
              />
            </button>

            {/* Accordion Sub-list */}
            {isCategoriesOpen && (
              <div className="mt-1 ml-3 pl-2.5 border-l border-slate-800 space-y-0.5 animate-fadeIn">
                {SIDEBAR_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const isActiveCat = currentCategorySlug === cat.id;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      title={cat.label}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-medium transition-all text-left group min-w-0 ${
                        isActiveCat
                          ? 'bg-emerald-600/20 text-emerald-300 font-bold border-l-2 border-emerald-400 pl-2'
                          : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
                          isActiveCat ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-400'
                        }`}
                      />
                      <span className="truncate flex-1">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Role-tailored Links */}
          {role === 'PROVIDER' && (
            <>
              <NavLink
                to="/provider/resources/new"
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`
                }
              >
                <PlusCircle className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                <span className="truncate">Add Resource</span>
              </NavLink>
              <NavLink
                to="/provider/resources"
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`
                }
              >
                <Package className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">My Listings</span>
              </NavLink>
            </>
          )}

          {role === 'NGO' && (
            <NavLink
              to="/ngo/needs"
              onClick={() => setMobileOpen && setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                  isActive
                    ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                    : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                }`
              }
            >
              <Building2 className="w-4 h-4 flex-shrink-0 text-purple-400" />
              <span className="truncate">Resource Needs</span>
            </NavLink>
          )}

          {role === 'ADMIN' && (
            <>
              <NavLink
                to="/admin/users"
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`
                }
              >
                <User className="w-4 h-4 flex-shrink-0 text-purple-400" />
                <span className="truncate">User Management</span>
              </NavLink>
              <NavLink
                to="/admin/resources"
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`
                }
              >
                <Package className="w-4 h-4 flex-shrink-0 text-blue-400" />
                <span className="truncate">All Resources</span>
              </NavLink>
              <NavLink
                to="/admin/verification"
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`
                }
              >
                <ShieldAlert className="w-4 h-4 flex-shrink-0 text-amber-400" />
                <span className="truncate">Verifications</span>
              </NavLink>
              <NavLink
                to="/admin/reports"
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`
                }
              >
                <FileText className="w-4 h-4 flex-shrink-0 text-rose-400" />
                <span className="truncate">Reports</span>
              </NavLink>
              <NavLink
                to="/admin/analytics"
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`
                }
              >
                <BarChart3 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                <span className="truncate">Analytics</span>
              </NavLink>
            </>
          )}

          {/* Wishlist */}
          <NavLink
            to="/app/wishlist"
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                isActive
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`
            }
          >
            <Heart className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span className="truncate">Wishlist</span>
          </NavLink>

          {/* My Requests */}
          <NavLink
            to="/app/requests"
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                isActive
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`
            }
          >
            <ClipboardList className="w-4 h-4 flex-shrink-0 text-amber-400" />
            <span className="truncate">My Requests</span>
          </NavLink>

          {/* Deliveries */}
          <NavLink
            to={getDeliveriesPath()}
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                isActive
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`
            }
          >
            <Truck className="w-4 h-4 flex-shrink-0 text-blue-400" />
            <span className="truncate">Deliveries</span>
          </NavLink>

          {/* Notifications */}
          <NavLink
            to="/notifications"
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 min-w-0 ${
                isActive
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`
            }
          >
            <Bell className="w-4 h-4 flex-shrink-0 text-emerald-400" />
            <span className="truncate">Notifications</span>
          </NavLink>
        </nav>
      </div>

      {/* Footer / Account Settings & Logout */}
      <div className="p-3.5 border-t border-slate-800 space-y-1 text-xs">
        <NavLink
          to="/profile"
          onClick={() => setMobileOpen && setMobileOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3.5 py-2 rounded-xl font-medium transition-all min-w-0 ${
              isActive ? 'bg-slate-800 text-white font-bold' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`
          }
        >
          <User className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <span className="truncate">Profile</span>
        </NavLink>

        <NavLink
          to="/profile"
          onClick={() => setMobileOpen && setMobileOpen(false)}
          className="flex items-center gap-3 px-3.5 py-2 rounded-xl font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all min-w-0"
        >
          <Settings className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <span className="truncate">Settings</span>
        </NavLink>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors text-left min-w-0"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-64 h-screen z-40">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 animate-fadeIn"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-64 h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
