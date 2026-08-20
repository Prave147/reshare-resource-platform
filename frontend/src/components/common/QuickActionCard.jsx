import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const actionColorMap = {
  emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
  amber: 'bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white',
  purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
  blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
  rose: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white',
  slate: 'bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white'
};

export const QuickActionCard = ({
  title,
  description,
  icon: Icon,
  to,
  onClick,
  color = 'emerald',
  badge
}) => {
  const iconClass = actionColorMap[color] || actionColorMap.emerald;

  const content = (
    <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-between gap-4 group cursor-pointer h-full min-w-0">
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        {Icon && (
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-200 flex-shrink-0 ${iconClass}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
              {title}
            </h4>
            {badge && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex-shrink-0">
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="w-7 h-7 rounded-full bg-slate-50 group-hover:bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all flex-shrink-0">
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </div>
  );

  if (to) {
    return <Link to={to} className="block h-full min-w-0">{content}</Link>;
  }

  return (
    <button type="button" onClick={onClick} className="w-full text-left h-full min-w-0">
      {content}
    </button>
  );
};

export default QuickActionCard;
