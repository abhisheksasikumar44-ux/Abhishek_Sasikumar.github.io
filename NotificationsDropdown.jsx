import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function NotificationsDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = () => {
    api.get('/notifications?limit=10').then((res) => setNotifications(res.data.notifications || []));
    api.get('/notifications/unread-count').then((res) => setUnreadCount(res.data.count || 0));
  };

  useEffect(() => {
    fetchNotifications();
    const id = setInterval(fetchNotifications, 60000);
    return () => clearInterval(id);
  }, []);

  const markRead = (id) => {
    api.patch(`/notifications/${id}/read`).then(() => fetchNotifications());
  };

  const markAllRead = () => {
    api.patch('/notifications/read-all').then(() => fetchNotifications());
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen(!open);
          if (open) fetchNotifications();
        }}
        className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        aria-label="Notifications"
      >
        <svg className="w-5 h-5 text-slate-600 dark:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-1 w-80 max-h-96 overflow-auto bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-20 animate-slide-up">
            <div className="p-3 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <span className="font-semibold">Notifications</span>
              {unreadCount > 0 && (
                <button type="button" onClick={markAllRead} className="text-sm text-campus-600 dark:text-campus-400 hover:underline">
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-auto">
              {notifications.length === 0 ? (
                <p className="p-4 text-slate-500 text-sm">No notifications</p>
              ) : (
                notifications.map((n) => (
                  <Link
                    key={n._id}
                    to={n.item ? `/item/${n.item._id || n.item}` : '#'}
                    onClick={() => {
                      setOpen(false);
                      if (!n.read) markRead(n._id);
                    }}
                    className={
                      'block px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 border-b border-slate-100 dark:border-slate-700 last:border-0 ' +
                      (!n.read ? 'bg-campus-50/50 dark:bg-campus-900/20' : '')
                    }
                  >
                    <p className="font-medium text-sm">{n.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{n.message}</p>
                  </Link>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
