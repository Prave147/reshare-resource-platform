import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, PlusCircle, User, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { isAuthenticated, user, role, logout, getRoleDashboardPath } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleListResourceClick = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/provider/resources/new');
    } else {
      navigate('/provider/resources/new');
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-emerald-500/20">
              <span className="text-xl">♻️</span>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Re<span className="text-emerald-600">Share</span>
              </span>
              <span className="block text-[10px] font-semibold text-slate-500 tracking-wider uppercase -mt-1">
                Resource Exchange
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
            <Link to="/explore" className="hover:text-emerald-600 transition-colors">
              Explore
            </Link>
            <Link to="/categories" className="hover:text-emerald-600 transition-colors">
              Categories
            </Link>
            <Link to="/how-it-works" className="hover:text-emerald-600 transition-colors">
              How It Works
            </Link>
            <Link to="/impact" className="hover:text-emerald-600 transition-colors">
              Impact
            </Link>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={handleListResourceClick}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold text-sm rounded-xl border border-emerald-200 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              List a Resource
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  to={getRoleDashboardPath(role)}
                  className="px-4 py-2 bg-slate-900 text-white font-semibold text-sm rounded-xl hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-slate-700 font-semibold text-sm hover:text-emerald-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-3">
          <Link
            to="/explore"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-lg"
          >
            Explore Resources
          </Link>
          <Link
            to="/categories"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-lg"
          >
            Categories
          </Link>
          <Link
            to="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-lg"
          >
            How It Works
          </Link>
          <Link
            to="/impact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-slate-700 font-medium hover:bg-slate-50 rounded-lg"
          >
            Community Impact
          </Link>
          <div className="pt-2 border-t border-slate-100 flex flex-col space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleListResourceClick();
              }}
              className="w-full py-2.5 bg-emerald-50 text-emerald-700 font-semibold text-center rounded-xl border border-emerald-200"
            >
              List a Resource
            </button>
            {isAuthenticated ? (
              <Link
                to={getRoleDashboardPath(role)}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 bg-slate-900 text-white font-semibold text-center rounded-xl"
              >
                Go to Dashboard
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-center text-slate-700 font-semibold border border-slate-200 rounded-xl"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-center bg-emerald-600 text-white font-semibold rounded-xl"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
