import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { CustomLogo } from '../CustomLogo';
import { NotificationsPanel } from '../NotificationsPanel';

interface GlobalHeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onOpenMenu: () => void;
}

export function GlobalHeader({ 
  theme, toggleTheme, onOpenMenu 
}: GlobalHeaderProps) {
  const { user, isGuest } = useAuth();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const initial = user?.email ? user.email[0].toUpperCase() : 'V';

  const handleHomeClick = () => {
    window.location.hash = '#/';
  };

  return (
    <>
      <motion.header 
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mobile-header glass-panel"
        style={{ 
          padding: 'env(safe-area-inset-top, 0px) 20px 0 20px', 
          height: 'calc(72px + env(safe-area-inset-top, 0px))', 
          zIndex: 40,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-subtle)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
        }}
      >
        <motion.div 
          onClick={handleHomeClick}
          className="hide-on-desktop"
          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 450, damping: 20 }}
        >
          <CustomLogo theme={theme} variant="horizontal" size={32} />
        </motion.div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
          {/* Theme Toggle Button with Rotation Animation */}
          <motion.button 
            className="btn-icon" 
            style={{ 
              width: 40, 
              height: 40, 
              borderRadius: 12,
              background: 'var(--surface-tile-bg)',
              border: '1px solid var(--surface-tile-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)',
              position: 'relative',
              overflow: 'hidden'
            }} 
            onClick={toggleTheme}
            whileHover={{ scale: 1.05, borderColor: 'var(--border-strong)' }}
            whileTap={{ scale: 0.92, rotate: 180 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            aria-label="Alternar tema"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={theme}
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {theme === 'dark' ? <Sun size={18} color="#D99B38" /> : <Moon size={18} color="var(--text-main)" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>

          {/* Notifications Button with Subtle Ping */}
          <motion.button 
            className="btn-icon" 
            style={{ 
              width: 40, 
              height: 40, 
              borderRadius: 12, 
              position: 'relative',
              background: 'var(--surface-tile-bg)',
              border: '1px solid var(--surface-tile-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)'
            }}
            onClick={() => setIsNotificationsOpen(true)}
            whileHover={{ scale: 1.05, borderColor: 'var(--border-strong)' }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            aria-label="Notificações"
          >
            <Bell size={18} />
            {!isGuest && (
              <span style={{ position: 'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius: 4, backgroundColor: 'var(--color-primary)', display: 'flex' }}>
                <span 
                  style={{ 
                    position: 'absolute', 
                    inset: -2, 
                    borderRadius: 999, 
                    backgroundColor: 'var(--color-primary)', 
                    opacity: 0.65, 
                    animation: 'ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite' 
                  }} 
                />
              </span>
            )}
          </motion.button>

          {/* User Profile Avatar */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ 
              width: 40, 
              height: 40, 
              borderRadius: 12, 
              background: 'linear-gradient(135deg, var(--bg-elevated) 0%, var(--bg-surface-solid) 100%)',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 14,
              border: user ? '1.5px solid var(--color-primary)' : '1px solid var(--border-strong)',
              cursor: 'pointer',
              padding: 0,
              boxShadow: 'inset 0 1px 0 var(--surface-card-highlight)'
            }}
            onClick={onOpenMenu}
            aria-label="Abrir menu do perfil"
          >
            {initial}
          </motion.button>
        </div>
      </motion.header>

      <NotificationsPanel 
        isOpen={isNotificationsOpen} 
        onClose={() => setIsNotificationsOpen(false)} 
      />
    </>
  );
}
