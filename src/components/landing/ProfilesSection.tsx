import { motion } from 'framer-motion';
import { HardHat, Briefcase, Home, Building2 } from 'lucide-react';

const profiles = [
  {
    icon: <Home size={24} strokeWidth={1.8} />,
    title: 'Proprietários',
    tagline: 'Acompanhe gastos, cronograma e evite desperdícios.',
    tags: ['Controle de Obra', 'Lista de Compras', 'Raio-X'],
    color: '#10B981',
    bg: 'rgba(16, 185, 129, 0.14)',
  },
  {
    icon: <HardHat size={24} strokeWidth={1.8} />,
    title: 'Prestadores & Eletricistas',
    tagline: 'Dimensione fios NBR 5410 e feche orçamentos em PDF.',
    tags: ['Fios NBR 5410', 'Orçamento PDF', 'Agenda'],
    color: '#FF6B00',
    bg: 'rgba(255, 107, 0, 0.14)',
  },
  {
    icon: <Briefcase size={24} strokeWidth={1.8} />,
    title: 'Arquitetos & Engenheiros',
    tagline: 'Gerencie projetos, vistorias técnicas e clientes.',
    tags: ['Diário Técnico', 'Tendências', 'Normas NBR'],
    color: '#3B82F6',
    bg: 'rgba(59, 130, 246, 0.14)',
  },
  {
    icon: <Building2 size={24} strokeWidth={1.8} />,
    title: 'Construtoras',
    tagline: 'Centralize equipes, compras e fluxo financeiro.',
    tags: ['Multi-Obras', 'Curva S (BI)', 'DRE & Equipes'],
    color: '#8B5CF6',
    bg: 'rgba(139, 92, 246, 0.14)',
  },
];

export function ProfilesSection() {
  return (
    <section className="landing-section">
      <div className="landing-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="landing-section-title">
            Um sistema adaptado ao <span className="text-gradient">seu perfil</span>
          </h2>
          <p className="landing-section-subtitle">
            Painel, ferramentas e métricas desenhados para quem executa, projeta ou constrói.
          </p>
        </motion.div>

        <div className="grid-cols-4">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.title}
              className="landing-card"
              style={{ textAlign: 'left', alignItems: 'flex-start' }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Top Color Accent Strip */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: `linear-gradient(90deg, ${profile.color}, transparent)`,
                }}
              />

              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  background: profile.bg,
                  color: profile.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                  border: `1px solid ${profile.color}30`,
                }}
              >
                {profile.icon}
              </div>

              <h3 className="card-title">{profile.title}</h3>
              <p className="card-description" style={{ marginBottom: 18, flex: 1 }}>
                {profile.tagline}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {profile.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: 'var(--surface-tile-bg)',
                      border: '1px solid var(--surface-tile-border)',
                      color: 'var(--text-main)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
