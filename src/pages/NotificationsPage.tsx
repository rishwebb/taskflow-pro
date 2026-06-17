import { Bell, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { useTasks } from '../contexts/TaskContext';
import type { ReactNode } from 'react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  icon: ReactNode;
  iconBg: string;
}

export default function NotificationsPage() {
  const { tasks } = useTasks();

  const notifications: NotificationItem[] = tasks.map((task) => {
    if (task.completed)
      return {
        id: task.id + '_completed',
        title: 'Task Completed',
        message: `You finished "${task.title}"`,
        time: 'Recently',
        icon: <CheckCircle size={24} className="text-success" />,
        iconBg: '#E2F8E9',
      };
    if (task.priority === 'high')
      return {
        id: task.id + '_high',
        title: 'High Priority Task',
        message: `You created "${task.title}"`,
        time: 'Action Required',
        icon: <AlertTriangle size={24} className="text-error" />,
        iconBg: '#FEE2E2',
      };
    return {
      id: task.id + '_added',
      title: 'Task Added',
      message: `Don't forget to complete "${task.title}"`,
      time: 'Active',
      icon: <Info size={24} className="text-primary" />,
      iconBg: '#EBEFFF',
    };
  });

  return (
    <div className="min-h-screen bg-bg pb-28 px-5">
      <div className="max-w-2xl mx-auto pt-8">
        <h1 className="text-2xl font-bold text-text-primary mb-6">Notifications</h1>

        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-28 h-28 rounded-full bg-primary-light flex items-center justify-center mb-8">
              <Bell size={56} className="text-primary" />
            </div>
            <p className="text-base font-bold text-text-primary mb-3">No notifications right now</p>
            <p className="text-sm text-text-secondary text-center px-6">
              You're all caught up! Check back later for updates and reminders.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="flex items-center gap-4 bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-4"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: n.iconBg }}
                >
                  {n.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-text-primary">{n.title}</p>
                  <p className="text-xs text-text-secondary truncate mt-0.5">{n.message}</p>
                </div>
                <span className="text-[11px] text-text-hint font-medium shrink-0">{n.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
