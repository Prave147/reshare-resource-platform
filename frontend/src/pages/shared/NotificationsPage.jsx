import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import PageHeader from '../../components/common/PageHeader';
import EmptyState from '../../components/common/EmptyState';
import { Bell, CheckCheck } from 'lucide-react';

export const NotificationsPage = () => {
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();

  return (
    <div className="max-w-4xl mx-auto space-y-6 min-w-0">
      <PageHeader
        title="Notifications & Alerts"
        description="Real-time updates regarding resource claim requests, delivery assignments, and OTP handshakes."
        icon={Bell}
        action={
          unreadCount > 0 ? (
            <button
              onClick={markAllRead}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <CheckCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Mark All Read</span>
            </button>
          ) : null
        }
      />

      {notifications.length === 0 ? (
        <EmptyState title="No notifications yet" description="System alerts and real-time updates will appear here." />
      ) : (
        <div className="space-y-3 min-w-0">
          {notifications.map((n) => (
            <div
              key={n._id}
              onClick={() => markRead(n._id)}
              className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer min-w-0 ${
                n.read
                  ? 'bg-white border-slate-200/80 text-slate-700'
                  : 'bg-emerald-50/60 border-emerald-200 text-slate-900 font-semibold shadow-xs'
              }`}
            >
              <div className="flex justify-between items-start gap-2 min-w-0">
                <h4 className="text-sm font-bold text-slate-900 truncate flex-1" title={n.title}>{n.title}</h4>
                <span className="text-[10px] text-slate-400 flex-shrink-0 whitespace-nowrap">
                  {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 break-words">{n.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
