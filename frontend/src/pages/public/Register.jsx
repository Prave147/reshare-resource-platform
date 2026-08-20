import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { UserPlus, Building2, Truck, UserCheck } from 'lucide-react';

export const Register = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') || 'INDIVIDUAL';

  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [address, setAddress] = useState('Salem, Tamil Nadu');

  // Organization fields
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState('Non-Profit NGO');

  // Delivery Vehicle fields
  const [vehicleType, setVehicleType] = useState('Two Wheeler (Motorcycle)');
  const [vehicleNumber, setVehicleNumber] = useState('');

  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { addToast } = useNotifications();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      addToast('Passwords do not match.', 'error');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name,
        email,
        phone,
        password,
        role,
        location: {
          type: 'Point',
          coordinates: [78.1460, 11.6643],
          address,
          city: 'Salem',
          state: 'Tamil Nadu'
        },
        organizationDetails: ['PROVIDER', 'NGO'].includes(role)
          ? { organizationName: orgName, organizationType: orgType, address }
          : {},
        vehicleDetails: role === 'DELIVERY_PARTNER'
          ? { vehicleType, vehicleNumber }
          : {}
      };

      const res = await register(payload);
      if (res.success) {
        addToast('Account created successfully! Redirecting...', 'success');
        navigate(res.redirectPath, { replace: true });
      } else {
        addToast(res.message || 'Registration failed.', 'error');
      }
    } catch (err) {
      addToast(err.message || 'Registration error', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-md shadow-emerald-600/20">
            ♻️
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Join the ReShare Community</h2>
          <p className="text-xs text-slate-500">
            Select your role to unlock community resource sharing and redistribution.
          </p>
        </div>

        {/* Role Selector Grid */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Select Account Role *
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => setRole('INDIVIDUAL')}
              className={`p-3 rounded-xl border text-center transition-all ${
                role === 'INDIVIDUAL'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              👤 Individual
            </button>
            <button
              type="button"
              onClick={() => setRole('PROVIDER')}
              className={`p-3 rounded-xl border text-center transition-all ${
                role === 'PROVIDER'
                  ? 'bg-amber-500 text-white border-amber-500 shadow-md'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              🏢 Provider
            </button>
            <button
              type="button"
              onClick={() => setRole('NGO')}
              className={`p-3 rounded-xl border text-center transition-all ${
                role === 'NGO'
                  ? 'bg-purple-600 text-white border-purple-600 shadow-md'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              🏛️ NGO
            </button>
            <button
              type="button"
              onClick={() => setRole('DELIVERY_PARTNER')}
              className={`p-3 rounded-xl border text-center transition-all ${
                role === 'DELIVERY_PARTNER'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              🚚 Delivery
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Priya Sundaram"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@example.com"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Location Address *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Fairlands, Salem, TN"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none"
              />
            </div>
          </div>

          {/* Conditional Role Fields */}
          {['PROVIDER', 'NGO'].includes(role) && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Organization Verification Info
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Organization Name</label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Green Hope Trust"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Organization Type</label>
                  <select
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none font-medium"
                  >
                    <option value="Non-Profit NGO">Non-Profit NGO</option>
                    <option value="Trust / Community Provider">Trust / Community Provider</option>
                    <option value="School / Educational Institution">School / Educational Institution</option>
                    <option value="Corporate CSR">Corporate CSR</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {role === 'DELIVERY_PARTNER' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Delivery Partner Vehicle Info
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Vehicle Type</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none font-medium"
                  >
                    <option value="Two Wheeler (Motorcycle)">Two Wheeler (Motorcycle)</option>
                    <option value="Scooter">Scooter</option>
                    <option value="Auto Rickshaw">Auto Rickshaw</option>
                    <option value="Small Delivery Van">Small Delivery Van</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Vehicle Number</label>
                  <input
                    type="text"
                    required
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    placeholder="TN-27-AX-8910"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Confirm Password *
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Complete Registration'}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-emerald-600 hover:underline">
            Login Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
