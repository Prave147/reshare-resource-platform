import React from 'react';

export const Badge = ({ type, text, className = '' }) => {
  let badgeStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm ';

  switch (type) {
    case 'FREE':
      badgeStyles += 'bg-emerald-500 text-white border border-emerald-600';
      break;
    case 'AFFORDABLE':
      badgeStyles += 'bg-amber-500 text-white border border-amber-600';
      break;
    case 'DELIVERY':
      badgeStyles += 'bg-blue-600 text-white border border-blue-700';
      break;
    case 'VERIFIED':
      badgeStyles += 'bg-emerald-100 text-emerald-800 border border-emerald-300';
      break;
    case 'PENDING':
      badgeStyles += 'bg-amber-100 text-amber-800 border border-amber-300';
      break;
    case 'ACCEPTED':
      badgeStyles += 'bg-blue-100 text-blue-800 border border-blue-300';
      break;
    case 'COMPLETED':
      badgeStyles += 'bg-green-100 text-green-800 border border-green-300';
      break;
    case 'REJECTED':
    case 'CANCELLED':
      badgeStyles += 'bg-red-100 text-red-800 border border-red-300';
      break;
    default:
      badgeStyles += 'bg-gray-100 text-gray-800 border border-gray-300';
      break;
  }

  return (
    <span className={`${badgeStyles} ${className}`}>
      {text || type}
    </span>
  );
};

export default Badge;
