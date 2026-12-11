import { motion } from 'framer-motion';
import { ArrowRight, Calculator, ClipboardList, FileText, Users } from 'lucide-react';

interface HeroSectionProps {
  onLogin: () => void;
  onRegister: () => void;
  onJumpToModule?: (moduleId: string) => void;
}

const quickModules = [
  { id: 'gestao', label: 'Gestão da Obra', icon: ClipboardList },
  { id: 'calculadoras', label: '+80 Calculadoras', icon: Calculator },
  { id: 'orcamentos', label: 'Orçamentos PDF', icon: FileText },
  { id: 'connect', label: 'CentralObra Connect', icon: Users },
];

export function HeroSection({ onRegister, onJumpToModule }: HeroSectionProps) {
  return (
    <section
      className="landing-section"
      style={{
        paddingTop: '132px',
        paddingBottom: '56px',
      }}
    >
      <div className="landing-container" style={{ maxWidth: 820, textAlign: 'center' }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(34px, 5.5vw, 58px)',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            lineHeight: 1.08,
            color: 'var(--text-main)',
            marginBottom: 18,
          }}
        >
          Sua obra organizada, do <span className="text-gradient">primeiro cálculo à entrega.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(16px, 2vw, 19px)',
            color: 'var(--text-muted)',
            lineHeight: 1.55,
            maxWidth: 620,
            margin: '0 auto 30px auto',
          }}
        >
          Gerencie gastos, cronograma, mais de 80 calculadoras técnicas e orçamentos em PDF em um único aplicativo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 42,
          }}
        >
          <motion.button
            type="button"
            onClick={onRegister}
            className="btn-landing-primary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            Criar conta grátis <ArrowRight size={17} />
          </motion.button>
          <motion.a
            href="/calculadoras"
            className="btn-landing-secondary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            <Calculator size={17} color="#FF6B00" /> Calculadoras gratuitas
          </motion.a>
        </motion.div>

        {/* Quick-jump module pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          {quickModules.map((mod) => (
            <motion.button
              key={mod.id}
              type="button"
              onClick={() => onJumpToModule?.(mod.id)}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                borderRadius: 999,
                background: 'var(--surface-tile-bg)',
                border: '1px solid var(--surface-card-border)',
                color: 'var(--text-main)',
                fontSize: 13.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <mod.icon size={15} color="#FF6B00" />
              <span>{mod.label}</span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
