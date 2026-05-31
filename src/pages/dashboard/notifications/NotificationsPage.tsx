import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bell, BellOff, CalendarCheck, MessageSquare, FileText, Gift, AlertCircle, Clock, XCircle, Check, CheckCheck, Trash2 } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { mockNotifications, type NotificationType } from '@/data/mock-notifications';

const typeConfig: Record<NotificationType, { icon: React.ReactNode; color: string; bg: string }> = {
  interview: { icon: <CalendarCheck className="w-4 h-4" />, color: 'text-accent', bg: 'bg-accent-light' },
  message: { icon: <MessageSquare className="w-4 h-4" />, color: 'text-blue-600', bg: 'bg-blue-50' },
  application: { icon: <FileText className="w-4 h-4" />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  offer: { icon: <Gift className="w-4 h-4" />, color: 'text-violet-600', bg: 'bg-violet-50' },
  system: { icon: <AlertCircle className="w-4 h-4" />, color: 'text-gray-600', bg: 'bg-gray-100' },
  reminder: { icon: <Clock className="w-4 h-4" />, color: 'text-amber-600', bg: 'bg-amber-50' },
  rejection: { icon: <XCircle className="w-4 h-4" />, color: 'text-red-500', bg: 'bg-red-50' },
};

type FilterType = 'all' | NotificationType;

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<FilterType>('all');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered = filter === 'all' ? notifications : notifications.filter((n) => n.type === filter);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'interview', label: 'Interviews' },
    { key: 'message', label: 'Messages' },
    { key: 'application', label: 'Applications' },
    { key: 'offer', label: 'Offers' },
    { key: 'system', label: 'System' },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Notifications</h2>
          <p className="text-sm text-text-secondary mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" icon={<CheckCheck className="w-4 h-4" />} onClick={markAllRead}>
            Mark all read
          </Button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 text-xs rounded-lg border cursor-pointer transition-colors ${
              filter === f.key
                ? 'bg-accent-light text-accent border-accent/30'
                : 'bg-white text-text-secondary border-border hover:border-text-muted'
            }`}
          >
            {f.label}
            {f.key === 'all' && unreadCount > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold bg-accent text-white rounded-full">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification list */}
      <div className="space-y-2">
        {filtered.map((notif, i) => {
          const config = typeConfig[notif.type];

          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              layout
            >
              <div
                className={`flex items-start gap-4 p-4 rounded-xl border transition-colors ${
                  notif.read
                    ? 'bg-white border-border'
                    : 'bg-accent-light/30 border-accent/20'
                }`}
              >
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${config.bg} ${config.color}`}>
                  {config.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className={`text-sm font-medium ${notif.read ? 'text-text-primary' : 'text-text-primary'}`}>
                        {notif.title}
                        {!notif.read && <span className="ml-2 inline-block w-2 h-2 rounded-full bg-accent" />}
                      </p>
                      {notif.sender && (
                        <p className="text-xs text-text-muted mt-0.5">From {notif.sender}</p>
                      )}
                    </div>
                    <span className="text-xs text-text-muted whitespace-nowrap flex-shrink-0">{notif.time}</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1 leading-relaxed">{notif.message}</p>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-3">
                    {notif.actionUrl && (
                      <Link to={notif.actionUrl}>
                        <Button variant="outline" size="sm">View Details</Button>
                      </Link>
                    )}
                    {!notif.read && (
                      <button
                        onClick={() => markRead(notif.id)}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-text-muted hover:text-text-primary cursor-pointer"
                      >
                        <Check className="w-3 h-3" /> Mark read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notif.id)}
                      className="flex items-center gap-1 px-2 py-1 text-xs text-text-muted hover:text-danger ml-auto cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {filtered.length === 0 && (
          <Card className="text-center py-12">
            <BellOff className="w-10 h-10 text-text-muted mx-auto mb-3" />
            <p className="text-sm font-medium text-text-primary">No notifications</p>
            <p className="text-xs text-text-muted mt-1">You're all caught up!</p>
          </Card>
        )}
      </div>
    </div>
  );
}
