import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-slate-950 font-bold">
                ♻️
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Re<span className="text-emerald-400">Share</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              "Give useful resources a second life." Connecting individuals, providers, NGOs, and delivery partners for free redistribution and affordable reuse.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Explore Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/explore" className="hover:text-emerald-400 transition-colors">All Resources</Link></li>
              <li><Link to="/explore?type=FREE" className="hover:text-emerald-400 transition-colors">Free Resources</Link></li>
              <li><Link to="/explore?type=AFFORDABLE" className="hover:text-emerald-400 transition-colors">Affordable Exchange</Link></li>
              <li><Link to="/categories" className="hover:text-emerald-400 transition-colors">8 Major Categories</Link></li>
              <li><Link to="/explore/map" className="hover:text-emerald-400 transition-colors">Interactive Map</Link></li>
            </ul>
          </div>

          {/* User Roles */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Community Roles</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/register?role=INDIVIDUAL" className="hover:text-emerald-400 transition-colors">Individual Recipients</Link></li>
              <li><Link to="/register?role=PROVIDER" className="hover:text-emerald-400 transition-colors">Resource Providers</Link></li>
              <li><Link to="/register?role=NGO" className="hover:text-emerald-400 transition-colors">NGOs & Organizations</Link></li>
              <li><Link to="/register?role=DELIVERY_PARTNER" className="hover:text-emerald-400 transition-colors">Delivery Partners</Link></li>
              <li><Link to="/how-it-works" className="hover:text-emerald-400 transition-colors">How It Works</Link></li>
            </ul>
          </div>

          {/* Trust & Delivery */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Platform Guarantee</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Verified Providers & NGOs</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Truck className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Optional Paid Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <RefreshCw className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Transparent Price vs Delivery Fee</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ReShare Platform. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-2 sm:mt-0">
            <span>Built for Community Resource Reuse</span>
            <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
