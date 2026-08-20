import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export const DashboardHero = ({
  name,
  roleLabel,
  organizationName,
  subtitle,
  icon: Icon = Sparkles,
  isVerified,
  verificationStatus,
  primaryAction,
  secondaryAction,
  gradient = 'from-slate-900 via-slate-800 to-slate-900',
  accentColor = 'emerald'
}) => {
  const getGreetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-r ${gradient} text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 transition-all duration-300 min-w-0`}
    >
      {/* Background Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 min-w-0">
        <div className="space-y-2 min-w-0 flex-1">
          {/* Role & Verification Tag */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-white/90">
              <Icon className="w-3.5 h-3.5" />
              <span>{roleLabel}</span>
            </span>

            {isVerified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-[11px] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Platform Verified</span>
              </span>
            )}

            {verificationStatus === 'PENDING' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-[11px] font-bold">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>Verification Under Review</span>
              </span>
            )}
          </div>

          {/* Personalized Headline */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white truncate" title={`${getGreetingTime()}, ${name}!`}>
            {getGreetingTime()}, {name}!
          </h1>

          {/* Subtitle / Organization Info */}
          <p className="text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed">
            {organizationName && (
              <strong className="text-white block sm:inline font-semibold mb-0.5 sm:mb-0">
                {organizationName} •{' '}
              </strong>
            )}
            {subtitle}
          </p>
        </div>

        {/* Action Buttons */}
        {(primaryAction || secondaryAction) && (
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto flex-shrink-0">
            {primaryAction && (
              primaryAction.to ? (
                <Link
                  to={primaryAction.to}
                  className="w-full sm:w-auto px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-200 flex items-center justify-center gap-2 flex-shrink-0"
                >
                  {primaryAction.icon && <primaryAction.icon className="w-4 h-4 flex-shrink-0" />}
                  <span>{primaryAction.label}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={primaryAction.onClick}
                  className="w-full sm:w-auto px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-200 flex items-center justify-center gap-2 flex-shrink-0"
                >
                  {primaryAction.icon && <primaryAction.icon className="w-4 h-4 flex-shrink-0" />}
                  <span>{primaryAction.label}</span>
                </button>
              )
            )}

            {secondaryAction && (
              <Link
                to={secondaryAction.to}
                className="w-full sm:w-auto px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-xl backdrop-blur-md border border-white/15 transition-all duration-200 flex items-center justify-center gap-2 flex-shrink-0"
              >
                {secondaryAction.icon && <secondaryAction.icon className="w-4 h-4 flex-shrink-0" />}
                <span>{secondaryAction.label}</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardHero;
