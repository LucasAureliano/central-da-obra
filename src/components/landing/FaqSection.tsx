import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Calculator } from 'lucide-react';

const faqs = [
  {
    question: 'As calculadoras de materiais e fios são gratuitas?',
    answer:
      'Sim. Todas as calculadoras de construção e o dimensionador elétrico NBR 5410 podem ser usados gratuitamente.',
  },
  {
    question: 'Funciona sem internet no canteiro de obras?',
    answer:
      'Sim. O aplicativo tem suporte offline (PWA) para consultas, cálculos e anotações mesmo sem sinal, sincronizando quando voltar a conexão.',
  },
  {
    question: 'Consigo gerar orçamentos em PDF com minha logomarca?',
    answer:
      'Sim. Você monta a proposta item a item e exporta um PDF pronto para enviar ao cliente pelo WhatsApp.',
  },
  {
    question: 'Posso cancelar ou trocar de plano a qualquer momento?',
    answer:
      'Sim. Não há fidelidade no plano mensal e você pode mudar de categoria direto pelo menu do aplicativo.',
  },
];

interface FaqSectionProps {
  onRegister?: () => void;
}

export function FaqSection({ onRegister }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="landing-section" id="faq">
      <div className="landing-container">
        <div className="faq-split-grid">
          {/* Left column */}
          <div className="section-header-left" style={{ marginBottom: 0 }}>
            <div className="lp-eyebrow">
              <span className="lp-eyebrow-line" />
              <span>Dúvidas frequentes</span>
            </div>
            <h2 className="landing-section-title">
              Respostas diretas sobre a plataforma
            </h2>
            <p className="landing-section-subtitle" style={{ marginBottom: 18 }}>
              Tudo o que você precisa saber antes de começar sua primeira obra no sistema.
            </p>
            <a
              href="mailto:contato@centralobra.com.br"
              style={{
                fontSize: 13.5,
                fontWeight: 600,
                color: 'var(--color-primary)',
                textDecoration: 'none',
              }}
            >
              Falar com a equipe →
            </a>
          </div>

          {/* Right column: Hairline Accordion */}
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="faq-item">
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      flexShrink: 0,
                      transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.22s ease',
                      color: openIndex === index ? 'var(--color-primary)' : 'var(--text-muted)',
                    }}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="faq-answer">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Final Discrete CTA Strip */}
        <div
          className="lp-card"
          style={{
            marginTop: 56,
            padding: '28px 30px',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <h3 style={{ fontSize: 'clamp(19px, 2.4vw, 24px)', fontWeight: 700, color: 'var(--text-main)', marginBottom: 6 }}>
              Pronto para organizar sua próxima obra?
            </h3>
            <p style={{ fontSize: 14.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.55 }}>
              Comece gratuitamente com controle de orçamento, calculadoras técnicas e geração de PDF.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {onRegister && (
              <button type="button" onClick={onRegister} className="btn-landing-primary">
                Criar conta gratuita <ArrowRight size={16} />
              </button>
            )}
            <a href="/calculadoras" className="btn-landing-secondary">
              <Calculator size={16} color="var(--color-primary)" /> Ver calculadoras
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
