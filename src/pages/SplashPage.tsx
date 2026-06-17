import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useAuth } from '../contexts/AuthContext';

export default function SplashPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setOpacity(1), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (loading) return;
    const t = setTimeout(() => {
      navigate(user ? '/dashboard' : '/login', { replace: true });
    }, 2000);
    return () => clearTimeout(t);
  }, [loading, user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-light to-bg">
      <img
        src={logo}
        alt="TaskFlow Pro"
        className="w-40 h-40 transition-opacity duration-[1500ms]"
        style={{ opacity }}
      />
    </div>
  );
}
