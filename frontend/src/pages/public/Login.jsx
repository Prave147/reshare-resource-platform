import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { LogIn, KeyRound, Sparkles } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { addToast } = useNotifications();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get('redirect');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        addToast('Login successful! Redirecting to dashboard...', 'success');
        navigate(redirectParam || res.redirectPath, { replace: true });
      } else {
        addToast(res.message || 'Login failed', 'error');
      }
    } catch (err) {
      addToast(err.message || 'Invalid credentials', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = async (demoEmail, roleLabel) => {
    setEmail(demoEmail);
    setPassword('password123');
    setLoading(true);
    try {
      const res = await login(demoEmail, 'password123');
      if (res.success) {
        addToast(`Logged in as Demo ${roleLabel}!`, 'success');
        navigate(redirectParam || res.redirectPath, { replace: true });
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="max-w-md w-full bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-md shadow-emerald-600/20">
            ♻️
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Welcome Back to ReShare</h2>
          <p className="text-xs text-slate-500">
            Log in to access your role-specific dashboard.
          </p>
        </div>

        {/* Quick Demo Login Preset Buttons */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            Quick One-Click Demo Logins:
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('user@reshare.demo', 'Individual')}
              className="py-1.5 px-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold rounded-lg text-left"
            >
              👤 Individual Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('provider@reshare.demo', 'Provider')}
              className="py-1.5 px-2 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-lg text-left"
            >
              🏢 Provider Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('ngo@reshare.demo', 'NGO')}
              className="py-1.5 px-2 bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold rounded-lg text-left"
            >
              🏛️ NGO Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('delivery@reshare.demo', 'Delivery Partner')}
              className="py-1.5 px-2 bg-blue-100 hover:bg-blue-200 text-blue-900 font-bold rounded-lg text-left"
            >
              🚚 Delivery Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('admin@reshare.demo', 'Admin')}
              className="col-span-2 py-1.5 px-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-center"
            >
              🛡️ Admin Demo Login
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@reshare.demo"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 pt-2">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-emerald-600 hover:underline">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
