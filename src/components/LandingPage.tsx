import { useState, useEffect } from 'react';
import { CalculatorLandingSection } from './landing/CalculatorLandingSection';
import { HeroSection } from './landing/HeroSection';
import { ProfilesSection } from './landing/ProfilesSection';
import { FeaturesGridSection } from './landing/FeaturesGridSection';
import { PricingSection } from './landing/PricingSection';
import { FaqSection } from './landing/FaqSection';
import { InstitutionalFooter } from './landing/InstitutionalFooter';
import { SEOArticleBlock } from './landing/SEOArticleBlock';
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

  useEffect(() => {
    document.title = 'CentralObra | Plataforma Inteligente para Construção Civil';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Planejamento, gestão financeira, compras, normas e mais de 80 calculadoras de materiais integradas em um único aplicativo para a construção civil.'
    );

    const scriptId = 'schema-org-data';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'CentralObra',
        operatingSystem: 'Web, Android, iOS',
        applicationCategory: 'BusinessApplication',
        description:
          'Plataforma completa para gestão de obras, calculadoras de materiais, financeiro e biblioteca técnica.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'BRL',
        },
      });
      document.head.appendChild(script);
    }
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (subPage !== 'home') {
      setSubPage('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
      className="landing-body"
      onScroll={(e) => setScrolled((e.target as HTMLElement).scrollTop > 40)}
      style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch', overflowX: 'hidden' }}
    >
      {/* Architectural Blueprint Background */}
      <div className="landing-bg" aria-hidden="true">
        <div className="shader-bg-wrapper">
          <div className="shader-grid" />
          <div className="shader-glow-1" />
          <div className="shader-glow-2" />
        </div>
      </div>

      <LandingNavbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onLogin={onLogin}
        onRegister={onRegister}
        scrolled={scrolled}
        onNavigate={(id) => handleScrollTo({ preventDefault: () => {} } as any, id)}
      />

      <HeroSection onLogin={onLogin} onRegister={onRegister} />

      <div id="perfis">
        <ProfilesSection />
      </div>

      <div id="calculadoras">
        <CalculatorLandingSection />
      </div>

      <div id="recursos">
        <FeaturesGridSection />
      </div>

      <div id="planos">
        <PricingSection onSubscribe={onRegister} />
      </div>

      <div id="como-funciona">
        <FaqSection />
      </div>

      <SEOArticleBlock onRegister={onRegister} />

      <InstitutionalFooter theme={theme} onLogin={onLogin} onNavigate={(page) => setSubPage(page)} />
    </div>
  );
}
