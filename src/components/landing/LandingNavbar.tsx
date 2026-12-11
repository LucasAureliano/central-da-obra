import React from 'react';
import { motion } from 'framer-motion';
import { Logo } from '../ui/Logo';
import { Sun, Moon } from 'lucide-react';

interface LandingNavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme?: () => void;
  onLogin: () => void;
  onRegister: () => void;
  scrolled: boolean;
  onNavigate?: (id: string) => void;
}

export function LandingNavbar({
  theme,
  onToggleTheme,
  onLogin,
  onRegister,
  scrolled,
  onNavigate,
}: LandingNavbarProps) {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      window.location.href = '/#' + id;
    }
  };

  const handleThemeToggle = () => {
    if (onToggleTheme) {
      onToggleTheme();
      return;
    }
    const newTheme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <nav className={`landing-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="landing-nav-container">
        <div className="nav-left">
          <motion.a
            href="/"
            style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Logo variant="horizontal" theme={theme} />
          </motion.a>
          <div className="desktop-only">
            <button
              type="button"
              className="btn-icon"
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                color: 'var(--text-main)',
                background: 'var(--surface-tile-bg)',
                border: '1px solid var(--surface-card-border)',
              }}
              onClick={handleThemeToggle}
              aria-label="Alternar tema claro ou escuro"
            >
              {theme === 'dark' ? <Sun size={16} color="#D99B38" /> : <Moon size={16} color="var(--text-main)" />}
            </button>
          </div>
        </div>

        <div className="nav-center mobile-hidden">
          <a href="/#o-que-faz" onClick={(e) => handleScrollTo(e, 'o-que-faz')} className="landing-nav-link">
            Plataforma
          </a>
          <a href="/#para-quem" onClick={(e) => handleScrollTo(e, 'para-quem')} className="landing-nav-link">
            Para quem
          </a>
          <a href="/#planos" onClick={(e) => handleScrollTo(e, 'planos')} className="landing-nav-link">
            Planos
          </a>
          <a href="/#faq" onClick={(e) => handleScrollTo(e, 'faq')} className="landing-nav-link">
            Dúvidas
          </a>
        </div>

        <div className="nav-right mobile-hidden">
          <button
            type="button"
            onClick={onLogin}
            className="landing-nav-link"
            style={{ color: 'var(--text-main)', fontWeight: 600, padding: '8px 12px' }}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={onRegister}
            className="btn-landing-primary"
            style={{ height: 38, padding: '0 16px', fontSize: 13.5, borderRadius: 10 }}
          >
            Criar conta
          </button>
        </div>

        <div className="nav-mobile-only">
          <button
            type="button"
            className="btn-icon"
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              color: 'var(--text-main)',
              background: 'var(--surface-tile-bg)',
              border: '1px solid var(--surface-card-border)',
            }}
            onClick={handleThemeToggle}
            aria-label="Alternar tema"
          >
            {theme === 'dark' ? <Sun size={16} color="#D99B38" /> : <Moon size={16} color="var(--text-main)" />}
          </button>
          <button
            type="button"
            onClick={onLogin}
            className="btn-landing-primary"
            style={{ height: 36, padding: '0 14px', fontSize: 13, borderRadius: 10 }}
          >
            Entrar
          </button>
        </div>
      </div>
    </nav>
  );
}
