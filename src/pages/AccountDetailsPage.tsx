import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, User, Phone } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function AccountDetailsPage() {
  const { profile, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(profile?.name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setPhone(profile.phone);
    }
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await updateProfile(name, phone);
      setMessage('Account updated successfully!');
      setTimeout(() => navigate('/profile'), 1500);
    } catch (err: any) {
      setMessage(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const initial = profile?.name?.charAt(0)?.toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-bg px-5 pt-8 pb-28">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <button onClick={() => navigate(-1)} className="text-text-primary p-2 hover:bg-border/30 rounded-full transition">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-text-primary">Account Details</h1>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <span className="text-4xl font-bold text-primary">{initial}</span>
          </div>
          <p className="text-xs text-text-hint">User ID: {profile?.uid || 'N/A'}</p>
          <p className="text-xs text-text-hint mt-1">
            Joined: {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'N/A'}
          </p>
        </div>

        {message && (
          <div className={`px-4 py-3 rounded-xl mb-6 text-sm ${message.includes('successfully') ? 'bg-success-light text-success' : 'bg-error-light text-error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="text-xs font-medium text-text-secondary mb-1.5 block">Email (Cannot be changed)</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-hint" />
              <input
                type="email"
                value={profile?.email || ''}
                disabled
                className="w-full border border-border bg-surface rounded-xl pl-12 pr-4 py-4 text-sm text-text-secondary cursor-not-allowed outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-text-secondary mb-1.5 block">Full Name</label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-hint" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full border border-border bg-surface rounded-xl pl-12 pr-4 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-text-secondary mb-1.5 block">Phone Number</label>
            <div className="relative">
              <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-hint" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full border border-border bg-surface rounded-xl pl-12 pr-4 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
              />
            </div>
          </div>

          <div className="pt-8">
            <button
              type="submit"
              disabled={saving}
              className="w-full h-14 bg-primary text-white font-bold rounded-2xl shadow-[0_4px_16px_rgba(79,107,255,0.35)] hover:bg-primary/90 transition disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
