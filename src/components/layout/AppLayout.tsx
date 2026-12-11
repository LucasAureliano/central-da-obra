import React, { type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Home, Briefcase, Sparkles, Calculator, Calendar, Menu as MenuIcon, Globe, Wallet, ClipboardCheck, BookOpen, Building2 } from 'lucide-react';
import { CustomLogo } from '../CustomLogo';
import { GlobalHeader } from '../ui/GlobalHeader';
import { AppInstallBanner } from '../ui/AppInstallBanner';

interface AppLayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: any;
  activeRole: string;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
  user,
  activeRole
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', flex: 1, position: 'relative', height: '100%', overflow: 'hidden', background: 'var(--bg-gradient-app)' }}>
      {/* Architectural Blueprint Ambient Layer */}
      <div className="app-ambient-backdrop" aria-hidden="true" />
      
      {/* Desktop Sidebar Navigation */}
      <aside className="sidebar-nav glass-panel" style={{ height: '100%', overflow: 'hidden', position: 'relative', zIndex: 2 }}>
        <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--border-subtle)', marginBottom: 16 }}>
          <CustomLogo theme={theme} />
        </div>
        
        <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 24 }}>
          
          {/* GRUPO PRINCIPAL */}
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, paddingLeft: 12, marginBottom: 8, display: 'block' }}>Geral</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
               <motion.button whileTap={{ scale: 0.95 }} id="tour-inicio-desktop" className={`nav-item-desktop ${activeTab === 'inicio' ? 'active' : ''}`} onClick={() => setActiveTab('inicio')}>
                  <Home size={20} /><span>Início</span>
               </motion.button>
               <motion.button whileTap={{ scale: 0.95 }} id="tour-obras-desktop" className={`nav-item-desktop ${activeTab === 'obras' ? 'active' : ''}`} onClick={() => setActiveTab('obras')}>
                  <Briefcase size={20} /><span>{(activeRole === 'architect' || activeRole === 'engineer') ? 'Projetos' : 'Obras'}</span>
               </motion.button>
               <motion.button whileTap={{ scale: 0.95 }} id="tour-assistente-desktop" className={`nav-item-desktop ${activeTab === 'assistente' ? 'active' : ''}`} onClick={() => setActiveTab('assistente')}>
                  <Sparkles size={20} /><span>Assistente IA</span>
               </motion.button>
               <motion.button whileTap={{ scale: 0.95 }} className={`nav-item-desktop ${activeTab === 'connect' ? 'active' : ''}`} onClick={() => setActiveTab('connect')}>
                  <Globe size={20} /><span>Connect</span>
               </motion.button>
            </div>
          </div>

          {/* GRUPO FERRAMENTAS */}
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, paddingLeft: 12, marginBottom: 8, display: 'block' }}>Ferramentas</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <motion.button whileTap={{ scale: 0.95 }} id="tour-calculos-desktop" className={`nav-item-desktop ${activeTab === 'calculos' || activeTab === 'Calculadoras' ? 'active' : ''}`} onClick={() => setActiveTab('calculos')}>
                  <Calculator size={20} /><span>Calculadoras</span>
              </motion.button>
              {(activeRole === 'architect' || activeRole === 'engineer' || activeRole === 'service') && (
                <motion.button whileTap={{ scale: 0.95 }} className={`nav-item-desktop ${activeTab === 'agenda-completa' || activeTab === 'Agenda' ? 'active' : ''}`} onClick={() => setActiveTab('agenda-completa')}>
                    <Calendar size={20} /><span>Agenda</span>
                </motion.button>
              )}
              {(activeRole === 'owner' || activeRole === 'builder') && (
                <motion.button whileTap={{ scale: 0.95 }} className={`nav-item-desktop ${activeTab === 'Financeiro' ? 'active' : ''}`} onClick={() => setActiveTab('Financeiro')}>
                    <Wallet size={20} /><span>Financeiro</span>
                </motion.button>
              )}
              {(activeRole === 'builder') && (
                <motion.button whileTap={{ scale: 0.95 }} className={`nav-item-desktop ${activeTab === 'Centro de Operações' ? 'active' : ''}`} onClick={() => setActiveTab('Centro de Operações')}>
                    <Building2 size={20} /><span>Operações</span>
                </motion.button>
              )}
              {(activeRole === 'owner' || activeRole === 'architect' || activeRole === 'engineer') && (
                <motion.button whileTap={{ scale: 0.95 }} className={`nav-item-desktop ${activeTab === 'notas' ? 'active' : ''}`} onClick={() => setActiveTab('notas')}>
                    <ClipboardCheck size={20} /><span>Notas da Obra</span>
                </motion.button>
              )}
              <motion.button whileTap={{ scale: 0.95 }} className={`nav-item-desktop ${activeTab === 'Biblioteca & Normas' ? 'active' : ''}`} onClick={() => setActiveTab('Biblioteca & Normas')}>
                  <BookOpen size={20} /><span>Biblioteca Téc.</span>
              </motion.button>
            </div>
          </div>
          
          {/* CONFIGURAÇÕES */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <motion.button whileTap={{ scale: 0.95 }} id="tour-menu-desktop" className={`nav-item-desktop ${activeTab === 'menu' ? 'active' : ''}`} onClick={() => setActiveTab('menu')}>
                  <MenuIcon size={20} /><span>Menu Completo</span>
              </motion.button>
            </div>
          </div>

        </div>

        <div style={{ padding: 16, borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, background: 'var(--surface-tile-bg)' }}>
          <div style={{ 
            width: 34, 
            height: 34, 
            borderRadius: 10, 
            background: 'linear-gradient(135deg, var(--bg-elevated) 0%, var(--bg-surface-solid) 100%)',
            color: 'var(--text-main)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: 13,
            border: user ? '1.5px solid var(--color-primary)' : '1px solid var(--border-strong)',
            flexShrink: 0
          }}>
            {user && user.email ? user.email[0].toUpperCase() : 'U'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-main)' }}>{user ? 'Minha Conta' : 'Visitante'}</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{user ? user.email : 'Faça login'}</span>
          </div>
        </div>
      </aside>

      {/* Main Content Container (Header + Content + Bottom Nav) */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
        
        <GlobalHeader 
          theme={theme} 
          toggleTheme={toggleTheme} 
          onOpenMenu={() => setActiveTab('menu')} 
        />
        {/* Main Content Area */}
        <main className="main-content hide-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{ minHeight: '100%', height: activeTab === 'assistente' ? '100%' : undefined, display: 'flex', flexDirection: 'column' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="bottom-nav glass-panel">
          <motion.button whileTap={{ scale: 0.95 }} id="tour-inicio-mobile"
            className={`nav-item ${activeTab === 'inicio' ? 'active' : ''}`}
            onClick={() => setActiveTab('inicio')}
          >
            <div className="nav-icon-container">
              <Home size={22} />
            </div>
            <span>Início</span>
          </motion.button>
          
          <motion.button whileTap={{ scale: 0.95 }} id="tour-obras-mobile"
            className={`nav-item ${activeTab === 'obras' ? 'active' : ''}`}
            onClick={() => setActiveTab('obras')}
          >
            <div className="nav-icon-container">
              <Briefcase size={22} />
            </div>
            <span>{(activeRole === 'architect' || activeRole === 'engineer') ? 'Projetos' : 'Obras'}</span>
          </motion.button>

          <motion.button whileTap={{ scale: 0.95 }} id="tour-assistente-mobile"
            className={`nav-item highlight-nav ${activeTab === 'assistente' ? 'active' : ''}`}
            onClick={() => setActiveTab('assistente')}
          >
            <div className="nav-icon-container">
              <Sparkles size={22} />
            </div>
            <span>Assistente</span>
          </motion.button>

          {(activeRole === 'owner' || activeRole === 'service') ? (
            <motion.button whileTap={{ scale: 0.95 }} id="tour-calculos-mobile"
              className={`nav-item ${activeTab === 'calculos' ? 'active' : ''}`}
              onClick={() => setActiveTab('calculos')}
            >
              <div className="nav-icon-container">
                <Calculator size={22} />
              </div>
              <span>Cálculos</span>
            </motion.button>
          ) : (
            <motion.button whileTap={{ scale: 0.95 }} 
              className={`nav-item ${activeTab === 'agenda-completa' ? 'active' : ''}`}
              onClick={() => setActiveTab('agenda-completa')}
            >
              <div className="nav-icon-container">
                <Calendar size={22} />
              </div>
              <span>Agenda</span>
            </motion.button>
          )}

          <motion.button whileTap={{ scale: 0.95 }} id="tour-menu-mobile"
            className={`nav-item ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            <div className="nav-icon-container">
              <MenuIcon size={22} />
            </div>
            <span>Menu</span>
          </motion.button>
        </nav>

      </div>
    </div>
  );
};
