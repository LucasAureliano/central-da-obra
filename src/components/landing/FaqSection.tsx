import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'O aplicativo funciona sem internet no canteiro?',
    answer:
      'Sim. A CentralObra possui suporte offline (PWA) para você calcular materiais, consultar normas e registrar notas mesmo sem sinal, sincronizando ao reconectar.',
  },
  {
    question: 'Preciso pagar para usar as calculadoras de materiais?',
    answer:
      'Não. As calculadoras técnicas e o dimensionador de fios NBR 5410 estão liberados gratuitamente; os planos pagos desbloqueiam múltiplas obras, PDF White-Label e IA avançada.',
  },
  {
    question: 'As normas técnicas (NBR) estão atualizadas?',
    answer:
      'Sim. Mantemos as regras de alvenaria, concreto, instalações elétricas (NBR 5410) e índices SINAPI/TCPO atualizados com margens reais de obra.',
  },
  {
    question: 'Posso enviar orçamentos em PDF com minha logomarca?',
    answer:
      'Sim. Nos planos pagos você gera propostas profissionais e relatórios técnicos em PDF personalizados para envio imediato por WhatsApp ou e-mail.',
  },
  {
    question: 'Meus dados financeiros ficam seguros?',
    answer:
      'Sim. Utilizamos criptografia e infraestrutura Google Cloud/Firebase com controle de acesso individual por usuário e obra compartilhada.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="landing-section" id="faq">
      <div className="landing-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="landing-section-title">
            Perguntas <span className="text-gradient">Frequentes</span>
          </h2>
          <p className="landing-section-subtitle">Respostas diretas sobre como a plataforma funciona.</p>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="faq-item">
              <button type="button" className="faq-question" onClick={() => toggleOpen(index)}>
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  style={{
                    flexShrink: 0,
                    transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease',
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
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="faq-answer">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: 14, fontSize: 14.5 }}>Ainda tem alguma dúvida?</p>
          <a href="mailto:contato@centralobra.com.br" className="btn-landing-secondary">
            Fale com a equipe <MessageCircle size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
