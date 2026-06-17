import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Palette, RefreshCw, Trash2, Info, ChevronRight } from 'lucide-react';
import { settingsService } from '../services/settingsService';

export default function PreferencesPage() {
  const navigate = useNavigate();

  const handleClearCache = () => {
    settingsService.clearCache();
    alert('Cache cleared successfully');
  };

  return (
    <div className="min-h-screen bg-bg px-5 pt-8 pb-28">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <button onClick={() => navigate(-1)} className="text-text-primary p-2 hover:bg-border/30 rounded-full transition">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-text-primary">Preferences</h1>
        </div>

        {/* Appearance */}
        <p className="text-xs font-bold text-text-secondary tracking-wider mb-3 px-1">Appearance</p>
        <div className="bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden mb-6">
          <PreferenceRow
            icon={<Palette size={20} className="text-primary" />}
            title="Theme"
            subtitle="System Default"
            onClick={() => alert('Theme options coming soon')}
          />
        </div>

        {/* General */}
        <p className="text-xs font-bold text-text-secondary tracking-wider mb-3 px-1">General</p>
        <div className="bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden mb-6">
          <PreferenceRow
            icon={<RefreshCw size={20} className="text-primary" />}
            title="App Version"
            subtitle="1.0.0 (Build 1)"
            onClick={() => {}}
          />
        </div>

        {/* Data */}
        <p className="text-xs font-bold text-text-secondary tracking-wider mb-3 px-1">Data</p>
        <div className="bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden mb-6">
          <PreferenceRow
            icon={<Trash2 size={20} className="text-primary" />}
            title="Clear Local Cache"
            subtitle="Frees up space on your device"
            onClick={handleClearCache}
          />
        </div>

        {/* About */}
        <p className="text-xs font-bold text-text-secondary tracking-wider mb-3 px-1">About</p>
        <div className="bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-6 flex flex-col items-center text-center">
          <Info size={48} className="text-primary mb-4" />
          <p className="text-base font-bold text-text-primary">TaskFlow Pro</p>
          <p className="text-sm text-text-secondary mt-0.5">Version 1.0.0</p>
          <p className="text-xs text-text-hint mt-3">Developed by Rishav</p>
          <p className="text-xs text-text-hint">© 2026 TaskFlow Inc.</p>
        </div>
      </div>
    </div>
  );
}

interface PreferenceRowProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClick: () => void;
}

function PreferenceRow({ icon, title, subtitle, onClick }: PreferenceRowProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 px-5 py-4 hover:bg-bg/50 transition text-left"
    >
      <div className="w-10 h-10 rounded-lg bg-bg flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="text-xs text-text-secondary mt-0.5">{subtitle}</p>
      </div>
      <ChevronRight size={20} className="text-text-hint" />
    </button>
  );
}
