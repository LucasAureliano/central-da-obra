import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { HeroSection } from './landing/HeroSection';
import { ProductWalkthroughSection } from './landing/ProductWalkthroughSection';
import { ProfilesSection } from './landing/ProfilesSection';
import { PricingSection } from './landing/PricingSection';
import { FaqSection } from './landing/FaqSection';
import { InstitutionalFooter } from './landing/InstitutionalFooter';
import { GenericInfoPage } from './landing/GenericInfoPage';
import { LandingNavbar } from './landing/LandingNavbar';

interface LandingPageProps {
  onLogin: () => void;
  onRegister: () => void;
  theme: 'light' | 'dark';
  onToggleTheme?: () => void;
}

export function LandingPage({ onLogin, onRegister, theme, onToggleTheme }: LandingPageProps) {
  const [scrolled, setScrolled] = useState(false);
  const [subPage, setSubPage] = useState<'home' | 'history' | 'careers' | 'contact' | 'privacy' | 'terms'>('home');
  const [activeWalkthrough, setActiveWalkthrough] = useState('gestao');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ container: scrollContainerRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.title = 'CentralObra | Gestão de Obras, Cálculos e Orçamentos';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Controle gastos, cronograma, mais de 80 calculadoras técnicas e orçamentos em PDF em um único aplicativo para a construção civil.'
    );
  }, []);

  const scrollToSection = (id: string) => {
    if (subPage !== 'home') {
      setSubPage('home');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToModule = (moduleId: string) => {
    setActiveWalkthrough(moduleId);
    scrollToSection('o-que-faz');
  };

  if (subPage !== 'home') {
    return (
      <GenericInfoPage
        pageId={subPage}
        onBack={() => setSubPage('home')}
        onLogin={onLogin}
        onNavigate={(page) => setSubPage(page)}
        theme={theme}
      />
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      className="landing-body"
      onScroll={(e) => setScrolled((e.target as HTMLElement).scrollTop > 36)}
    >
      <motion.div className="lp-scroll-bar" style={{ scaleX }} />
      <div className="landing-bg" aria-hidden="true" />

      <LandingNavbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onLogin={onLogin}
        onRegister={onRegister}
        scrolled={scrolled}
        onNavigate={scrollToSection}
      />

      <HeroSection onLogin={onLogin} onRegister={onRegister} onJumpToModule={handleJumpToModule} />

      <ProductWalkthroughSection
        activeTab={activeWalkthrough}
        onTabChange={setActiveWalkthrough}
        onAction={onRegister}
      />

      <ProfilesSection />

      <PricingSection onSubscribe={onRegister} />

      <FaqSection onRegister={onRegister} />

      <InstitutionalFooter theme={theme} onLogin={onLogin} onNavigate={(page) => setSubPage(page)} />
    </div>
  );
}
