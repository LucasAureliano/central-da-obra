import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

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

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="landing-section" id="faq">
      <div className="landing-container">
        <div className="section-header" style={{ marginBottom: 34 }}>
          <h2 className="landing-section-title">
            Dúvidas <span className="text-gradient">frequentes</span>
          </h2>
          <p className="landing-section-subtitle">Respostas diretas sobre como a plataforma funciona.</p>
        </div>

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
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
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
    </section>
  );
}
