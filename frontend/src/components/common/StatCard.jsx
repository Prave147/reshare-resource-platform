import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const colorThemes = {
  emerald: {
    bg: 'bg-emerald-50 text-emerald-600',
    border: 'hover:border-emerald-500/50',
    badge: 'bg-emerald-100 text-emerald-800',
    valueText: 'text-slate-900',
    accentText: 'text-emerald-600'
  },
  amber: {
    bg: 'bg-amber-50 text-amber-600',
    border: 'hover:border-amber-500/50',
    badge: 'bg-amber-100 text-amber-800',
    valueText: 'text-slate-900',
    accentText: 'text-amber-600'
  },
  blue: {
    bg: 'bg-blue-50 text-blue-600',
    border: 'hover:border-blue-500/50',
    badge: 'bg-blue-100 text-blue-800',
    valueText: 'text-slate-900',
    accentText: 'text-blue-600'
  },
  purple: {
    bg: 'bg-purple-50 text-purple-600',
    border: 'hover:border-purple-500/50',
    badge: 'bg-purple-100 text-purple-800',
    valueText: 'text-slate-900',
    accentText: 'text-purple-600'
  },
  rose: {
    bg: 'bg-rose-50 text-rose-600',
    border: 'hover:border-rose-500/50',
    badge: 'bg-rose-100 text-rose-800',
    valueText: 'text-slate-900',
    accentText: 'text-rose-600'
  },
  slate: {
    bg: 'bg-slate-100 text-slate-700',
    border: 'hover:border-slate-400',
    badge: 'bg-slate-200 text-slate-800',
    valueText: 'text-slate-900',
    accentText: 'text-slate-600'
  }
};

export const StatCard = ({
  title,
  value,
  subtext,
  icon: Icon,
  color = 'emerald',
  to,
  trend,
  prefix = '',
  suffix = '',
  highlight = false
}) => {
  const theme = colorThemes[color] || colorThemes.emerald;

  const content = (
    <div
      className={`relative p-5 sm:p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full min-w-0 ${
        theme.border
      } ${to ? 'cursor-pointer hover:-translate-y-1 group' : ''} ${
        highlight ? 'ring-2 ring-amber-500/30' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider line-clamp-1">
          {title}
        </span>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {Icon && (
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${theme.bg}`}>
              <Icon className="w-4 h-4" />
            </div>
          )}
          {to && (
            <ArrowUpRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline gap-1">
          <p className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 truncate">
            {prefix}
            {typeof value === 'number' ? value.toLocaleString() : value}
            {suffix}
          </p>
        </div>

        {subtext && (
          <p className="text-xs text-slate-500 font-medium truncate" title={subtext}>
            {subtext}
          </p>
        )}

        {trend && (
          <div className="pt-1 flex items-center gap-1">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${theme.badge}`}>
              {trend}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  if (to) {
    return <Link to={to} className="block h-full min-w-0">{content}</Link>;
  }

  return content;
};

export default StatCard;
