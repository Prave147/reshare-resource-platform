import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CATEGORIES_CONFIG } from '../../config/categoryConfig';
import { resourceService } from '../../services/resourceService';
import ResourceCard from '../../components/resource/ResourceCard';
import Loader from '../../components/common/Loader';
import {
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  Heart,
  Users,
  Repeat,
  MapPin,
  Gift,
  Tag
} from 'lucide-react';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [freeResources, setFreeResources] = useState([]);
  const [affordableResources, setAffordableResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomeResources = async () => {
      try {
        const [freeRes, affRes] = await Promise.all([
          resourceService.getResources({ listingType: 'FREE', limit: 4 }),
          resourceService.getResources({ listingType: 'AFFORDABLE', limit: 4 })
        ]);
        if (freeRes.success) setFreeResources(freeRes.data);
        if (affRes.success) setAffordableResources(affRes.data);
      } catch (err) {
        console.error('Home data load error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeResources();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-600/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Community Resource Redistribution & Reuse
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white">
            GIVE WHAT YOU DON'T NEED. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-300">
              FIND WHAT YOU DO.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Give useful resources a second life by sharing them completely for free or offering usable second-hand items at an affordable price.
          </p>

          {/* Hero Search Box */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto relative flex items-center">
            <Search className="w-5 h-5 absolute left-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search engineering books, Dell laptop, school bags, food..."
              className="w-full pl-12 pr-36 py-4 bg-white/10 backdrop-blur-md border border-white/20 focus:border-emerald-400 focus:bg-white text-white focus:text-slate-900 text-sm rounded-2xl outline-none transition-all placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="absolute right-2 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
            >
              Search
            </button>
          </form>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/30 transition-all"
            >
              EXPLORE RESOURCES
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/register?role=PROVIDER"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm rounded-xl border border-white/20 backdrop-blur-md transition-all"
            >
              LIST A RESOURCE
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 8 Major Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Eight Major Resource Categories
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Discover community items or list what you no longer need across curated resource categories.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(CATEGORIES_CONFIG).map(([catName, config]) => (
            <Link
              key={catName}
              to={`/categories/${encodeURIComponent(catName)}`}
              className="p-5 bg-white border border-slate-200/80 rounded-2xl hover:border-emerald-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                ♻️
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 uppercase tracking-wider">
                  {catName}
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                  {config.subcategories.slice(0, 3).join(', ')}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FREE Resources Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-extrabold uppercase mb-2">
              <Gift className="w-3.5 h-3.5" />
              100% Free Redistribution
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Free Community Resources
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Resource price = ₹0. Pay only for optional transportation.
            </p>
          </div>

          <Link
            to="/explore?type=FREE"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 hover:text-emerald-700"
          >
            View All Free Items →
          </Link>
        </div>

        {loading ? (
          <Loader label="Loading free community resources..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {freeResources.map((res) => (
              <ResourceCard key={res._id} resource={res} />
            ))}
          </div>
        )}
      </section>

      {/* 4. AFFORDABLE Second-Hand Resources Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-extrabold uppercase mb-2">
              <Tag className="w-3.5 h-3.5" />
              Affordable Second-Hand Exchange
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Affordable Usable Resources
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Quality laptops, monitors, textbooks & furniture at reasonable second-hand prices.
            </p>
          </div>

          <Link
            to="/explore?type=AFFORDABLE"
            className="inline-flex items-center gap-1 text-sm font-bold text-amber-600 hover:text-amber-700"
          >
            View All Affordable Items →
          </Link>
        </div>

        {loading ? (
          <Loader label="Loading affordable second-hand items..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {affordableResources.map((res) => (
              <ResourceCard key={res._id} resource={res} />
            ))}
          </div>
        )}
      </section>

      {/* 5. How ReShare Works & Delivery System */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight">How ReShare Delivery Works</h2>
            <p className="text-slate-400 text-sm">
              Resource price and delivery fee are ALWAYS displayed separately with total transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-3">
              <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 font-bold rounded-xl flex items-center justify-center">
                1
              </div>
              <h3 className="text-lg font-bold text-white">Choose Pickup or Delivery</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                You can select <strong>SELF PICKUP</strong> (₹0 delivery fee) or <strong>REQUEST DELIVERY</strong>.
              </p>
            </div>

            <div className="p-6 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-3">
              <div className="w-10 h-10 bg-blue-500/20 text-blue-400 font-bold rounded-xl flex items-center justify-center">
                2
              </div>
              <h3 className="text-lg font-bold text-white">Delivery Partner Accepts Task</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Verified Delivery Partners perform transportation and receive the delivery fee according to distance calculations.
              </p>
            </div>

            <div className="p-6 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-3">
              <div className="w-10 h-10 bg-amber-500/20 text-amber-400 font-bold rounded-xl flex items-center justify-center">
                3
              </div>
              <h3 className="text-lg font-bold text-white">OTP Handshake Verification</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Provider verifies Pickup OTP with Delivery Partner; Recipient verifies Delivery OTP upon arrival.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Community Impact Counter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-3xl p-8 sm:p-12 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-1">
            <div className="text-4xl sm:text-5xl font-extrabold">2,450+</div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-90">Resources Reused</div>
          </div>
          <div className="space-y-1">
            <div className="text-4xl sm:text-5xl font-extrabold">1,280+</div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-90">People Supported</div>
          </div>
          <div className="space-y-1">
            <div className="text-4xl sm:text-5xl font-extrabold">320+</div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-90">Organizations Helped</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
