import React from 'react';

export const PageHeader = ({
  title,
  description,
  icon: Icon,
  action,
  badgeText,
  badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200'
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 mb-6 border-b border-slate-200/80">
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          {Icon && <Icon className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight truncate">
            {title}
          </h1>
          {badgeText && (
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${badgeColor}`}>
              {badgeText}
            </span>
          )}
        </div>
        {description && (
          <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-3xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="flex-shrink-0 flex items-center gap-3">
          {action}
        </div>
      )}
    </div>
  );
};

export default PageHeader;
