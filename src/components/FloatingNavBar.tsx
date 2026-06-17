import { Home, ListChecks, Bell, UserCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', icon: Home, label: 'Home' },
  { path: '/tasks', icon: ListChecks, label: 'Tasks' },
  { path: '/notifications', icon: Bell, label: 'Alerts' },
  { path: '/profile', icon: UserCircle, label: 'Profile' },
];

export default function FloatingNavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-4 bg-nav-bg rounded-[32px] px-5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                active ? 'bg-white/15' : 'hover:bg-white/10'
              }`}
              title={item.label}
            >
              <Icon
                size={24}
                className={`transition-opacity ${active ? 'text-white opacity-100' : 'text-white opacity-50'}`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
