import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, BellOff } from 'lucide-react';
import { settingsService } from '../services/settingsService';

export default function NotificationSettingsPage() {
  const navigate = useNavigate();
  const [permissionGranted, setPermissionGranted] = useState(false);

  // Load from local storage / settingsService
  const [pushEnabled, setPushEnabled] = useState(settingsService.get('pushEnabled', true));
  const [taskReminders, setTaskReminders] = useState(settingsService.get('taskReminders', true));
  const [taskCompletedAlerts, setTaskCompletedAlerts] = useState(settingsService.get('taskCompletedAlerts', true));
  const [highPriorityAlerts, setHighPriorityAlerts] = useState(settingsService.get('highPriorityAlerts', true));
  const [dailySummary, setDailySummary] = useState(settingsService.get('dailySummary', true));
  const [emailUpdates, setEmailUpdates] = useState(settingsService.get('emailUpdates', false));

  useEffect(() => {
    if ('Notification' in window) {
      setPermissionGranted(Notification.permission === 'granted');
    }
  }, []);

  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission();
      setPermissionGranted(result === 'granted');
    }
  };

  const handleToggle = (key: string, value: boolean, setter: (val: boolean) => void) => {
    setter(value);
    settingsService.set(key, value);
  };

  return (
    <div className="min-h-screen bg-bg px-5 pt-8 pb-28">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <button onClick={() => navigate(-1)} className="text-text-primary p-2 hover:bg-border/30 rounded-full transition">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-text-primary">Notification Settings</h1>
        </div>

        {/* System Permission Card */}
        <div className="bg-surface rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex items-center gap-4 mb-6">
          <div className={`p-2.5 rounded-full shrink-0 ${permissionGranted ? 'bg-success-light text-success' : 'bg-text-hint/10 text-text-hint'}`}>
            {permissionGranted ? <Bell size={24} /> : <BellOff size={24} />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-text-primary text-sm">Browser Permission</p>
            <p className="text-xs text-text-secondary">
              {permissionGranted ? 'Notifications are enabled' : 'Notifications are disabled'}
            </p>
          </div>
          {!permissionGranted && (
            <button
              onClick={requestPermission}
              className="text-xs font-bold text-primary hover:underline px-3 py-1.5"
            >
              ENABLE
            </button>
          )}
        </div>

        {/* In-App Settings */}
        <p className="text-xs font-bold text-text-secondary tracking-wider mb-3 px-1">IN-APP NOTIFICATIONS</p>
        <div className="bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden mb-6">
          <SwitchRow
            title="Push Notifications"
            subtitle="Receive alerts on your device"
            checked={pushEnabled}
            onChange={(val) => handleToggle('pushEnabled', val, setPushEnabled)}
          />
          <div className="h-px bg-border mx-4" />
          <SwitchRow
            title="Task Reminders"
            subtitle="Reminders for upcoming tasks"
            checked={taskReminders}
            onChange={(val) => handleToggle('taskReminders', val, setTaskReminders)}
          />
          <div className="h-px bg-border mx-4" />
          <SwitchRow
            title="Task Completed Alerts"
            subtitle="When a team member completes a task"
            checked={taskCompletedAlerts}
            onChange={(val) => handleToggle('taskCompletedAlerts', val, setTaskCompletedAlerts)}
          />
          <div className="h-px bg-border mx-4" />
          <SwitchRow
            title="High Priority Alerts"
            subtitle="Alerts for high priority assignments"
            checked={highPriorityAlerts}
            onChange={(val) => handleToggle('highPriorityAlerts', val, setHighPriorityAlerts)}
          />
        </div>

        {/* Email Settings */}
        <p className="text-xs font-bold text-text-secondary tracking-wider mb-3 px-1">EMAIL NOTIFICATIONS</p>
        <div className="bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden">
          <SwitchRow
            title="Daily Summary"
            subtitle="Receive a daily digest of tasks"
            checked={dailySummary}
            onChange={(val) => handleToggle('dailySummary', val, setDailySummary)}
          />
          <div className="h-px bg-border mx-4" />
          <SwitchRow
            title="Email Updates"
            subtitle="Marketing and product updates"
            checked={emailUpdates}
            onChange={(val) => handleToggle('emailUpdates', val, setEmailUpdates)}
          />
        </div>
      </div>
    </div>
  );
}

interface SwitchRowProps {
  title: string;
  subtitle: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function SwitchRow({ title, subtitle, checked, onChange }: SwitchRowProps) {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex-1 min-w-0 pr-4">
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="text-xs text-text-secondary mt-0.5">{subtitle}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`w-11 h-6 rounded-full relative transition-colors shrink-0 ${checked ? 'bg-primary' : 'bg-border'}`}
      >
        <div
          className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform shadow-[0_1px_3px_rgba(0,0,0,0.2)] ${
            checked ? 'translate-x-5.5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}
