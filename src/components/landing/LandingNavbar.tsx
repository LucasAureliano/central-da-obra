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
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Logo variant="horizontal" theme={theme} />
          </motion.a>
          <div className="desktop-only">
            <motion.button
              type="button"
              className="btn-icon"
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                color: 'var(--text-main)',
                background: 'var(--surface-tile-bg)',
                border: '1px solid var(--surface-card-border)',
              }}
              onClick={handleThemeToggle}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9, rotate: 180 }}
              aria-label="Alternar tema claro ou escuro"
            >
              {theme === 'dark' ? <Sun size={18} color="#FFB800" /> : <Moon size={18} color="#4F46E5" />}
            </motion.button>
          </div>
        </div>

        <div className="nav-center mobile-hidden">
          <a href="/#o-que-faz" onClick={(e) => handleScrollTo(e, 'o-que-faz')} className="landing-nav-link">
            O que faz
          </a>
          <a href="/#para-quem" onClick={(e) => handleScrollTo(e, 'para-quem')} className="landing-nav-link">
            Para quem
          </a>
          <a href="/#planos" onClick={(e) => handleScrollTo(e, 'planos')} className="landing-nav-link">
            Planos
          </a>
        </div>

        <div className="nav-right mobile-hidden">
          <motion.button
            type="button"
            onClick={onLogin}
            className="landing-nav-link"
            style={{ color: 'var(--text-main)', fontWeight: 600, padding: '8px 12px' }}
            whileTap={{ scale: 0.96 }}
          >
            Entrar
          </motion.button>
          <motion.button
            type="button"
            onClick={onRegister}
            className="btn-landing-primary"
            style={{ height: 40, padding: '0 18px', fontSize: 14 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            Começar grátis
          </motion.button>
        </div>

        <div className="nav-mobile-only">
          <motion.button
            type="button"
            className="btn-icon"
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              color: 'var(--text-main)',
              background: 'var(--surface-tile-bg)',
              border: '1px solid var(--surface-card-border)',
            }}
            onClick={handleThemeToggle}
            whileTap={{ scale: 0.9, rotate: 180 }}
            aria-label="Alternar tema"
          >
            {theme === 'dark' ? <Sun size={18} color="#FFB800" /> : <Moon size={18} color="#4F46E5" />}
          </motion.button>
          <motion.button
            type="button"
            onClick={onLogin}
            className="btn-landing-primary"
            style={{ height: 38, padding: '0 16px', fontSize: 13.5 }}
            whileTap={{ scale: 0.96 }}
          >
            Entrar
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
