import React from 'react';
import { Briefcase, MessageCircle } from 'lucide-react';
import { Logo } from '../ui/Logo';

interface InstitutionalFooterProps {
  theme: 'light' | 'dark';
  onLogin: () => void;
  onNavigate: (page: 'home' | 'history' | 'careers' | 'contact' | 'privacy' | 'terms') => void;
}

export function InstitutionalFooter({ onLogin, onNavigate }: InstitutionalFooterProps) {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (window.location.pathname !== '/' || window.location.search !== '') {
      window.location.href = '/#' + id;
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="landing-footer">
      <div className="landing-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="horizontal" theme="dark" />
            <p style={{ color: '#94A3B8', lineHeight: 1.55, margin: 0, maxWidth: 260, fontSize: 13.5 }}>
              Organize obras, cálculos, orçamentos e profissionais em um único aplicativo.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/centralobra.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/centralobra"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <Briefcase size={17} />
              </a>
              <a href="mailto:contato@centralobra.com.br" className="social-icon" aria-label="Contato">
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Produto</h4>
            <ul className="footer-links">
              <li>
                <a href="#o-que-faz" onClick={(e) => handleScrollTo(e, 'o-que-faz')} className="footer-link">
                  O que o app faz
                </a>
              </li>
              <li>
                <a href="#para-quem" onClick={(e) => handleScrollTo(e, 'para-quem')} className="footer-link">
                  Perfis de uso
                </a>
              </li>
              <li>
                <a href="#planos" onClick={(e) => handleScrollTo(e, 'planos')} className="footer-link">
                  Planos
                </a>
              </li>
              <li>
                <a href="/calculadoras" className="footer-link" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                  Calculadoras Grátis
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Empresa</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onNavigate('history')} className="footer-link">
                  Sobre nós
                </button>
              </li>
              <li>
                <a href="/blog" className="footer-link">
                  Blog
                </a>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="footer-link">
                  Contato
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Suporte</h4>
            <ul className="footer-links">
              <li>
                <a href="#faq" onClick={(e) => handleScrollTo(e, 'faq')} className="footer-link">
                  Dúvidas Frequentes
                </a>
              </li>
              <li>
                <button type="button" onClick={onLogin} className="footer-link">
                  Entrar no App
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('privacy')} className="footer-link">
                  Privacidade
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('terms')} className="footer-link">
                  Termos de Uso
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} CentralObra. Todos os direitos reservados.</p>
          <p>Gestão de obras, cálculos e orçamentos.</p>
        </div>
      </div>
    </footer>
  );
}
