import { useNavigate } from 'react-router-dom';
import { UserCircle, Bell, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();

  const initial = profile?.name?.charAt(0)?.toUpperCase() || 'U';

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const settingsItems = [
    { icon: UserCircle, label: 'Account Details', path: '/account-details' },
    { icon: Bell, label: 'Notifications', path: '/notification-settings' },
    { icon: Settings, label: 'Preferences', path: '/preferences' },
  ];

  return (
    <div className="min-h-screen bg-bg pb-28 px-5">
      <div className="max-w-2xl mx-auto pt-8">
        <h1 className="text-2xl font-bold text-text-primary mb-6">Profile</h1>

        {/* User Card */}
        <div className="flex items-center gap-4 bg-surface rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] p-4">
          <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center shrink-0">
            <span className="text-xl font-bold text-primary">{initial}</span>
          </div>
          <div>
            <p className="font-bold text-text-primary">{profile?.name || 'Loading...'}</p>
            <p className="text-sm text-text-secondary">{profile?.email || ''}</p>
          </div>
        </div>

        {/* Settings */}
        <p className="text-xs font-bold text-text-secondary tracking-wider mt-8 mb-4">SETTINGS</p>
        <div className="bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden">
          {settingsItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={item.path}>
                <button
                  onClick={() => navigate(item.path)}
                  className="w-full flex items-center gap-4 px-5 py-4 hover:bg-bg/50 transition"
                >
                  <div className="w-10 h-10 rounded-full bg-bg flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-text-primary" />
                  </div>
                  <span className="flex-1 text-left font-semibold text-text-primary">{item.label}</span>
                  <ChevronRight size={20} className="text-text-secondary" />
                </button>
                {i < settingsItems.length - 1 && <div className="h-px bg-border mx-5" />}
              </div>
            );
          })}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full h-14 bg-error-light text-error font-bold rounded-2xl mt-8 flex items-center justify-center gap-3 hover:bg-error-light/80 transition"
        >
          <LogOut size={20} />
          Log Out
        </button>
      </div>
    </div>
  );
}
