import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { sendPasswordReset } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await sendPasswordReset(email);
      setSent(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg px-6 pt-8">
      <div className="max-w-md mx-auto">
        <button onClick={() => navigate(-1)} className="text-text-primary mb-8">
          <ArrowLeft size={24} />
        </button>

        {sent ? (
          <div className="flex flex-col items-center text-center mt-8">
            <div className="w-24 h-24 rounded-full bg-success-light flex items-center justify-center mb-6">
              <Mail size={48} className="text-success" />
            </div>
            <h1 className="text-2xl font-bold text-text-primary mb-3">Check Your Email</h1>
            <p className="text-text-secondary mb-12 px-4">
              We have sent password recovery instructions to your email address.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="w-full h-14 bg-primary text-white font-bold rounded-2xl shadow-[0_4px_16px_rgba(79,107,255,0.35)] hover:bg-primary/90 transition"
            >
              Return to Login
            </button>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-text-primary">Reset Password</h1>
            <p className="text-text-secondary mt-2 mb-12">
              Enter your email address and we'll send you instructions to reset your password.
            </p>

            {error && (
              <div className="bg-error-light text-error px-4 py-3 rounded-xl mb-6 text-sm">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="relative mb-12">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-hint" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full border border-border bg-surface rounded-xl pl-12 pr-4 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 bg-primary text-white font-bold rounded-2xl shadow-[0_4px_16px_rgba(79,107,255,0.35)] hover:bg-primary/90 transition disabled:opacity-60"
              >
                {loading ? (
                  <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  'Send Reset Link'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
