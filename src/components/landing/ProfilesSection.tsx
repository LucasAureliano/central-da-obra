import { motion } from 'framer-motion';
import { HardHat, Briefcase, Home, Building2, Check } from 'lucide-react';

const profiles = [
  {
    icon: Home,
    title: 'Proprietários',
    description: 'Controle quanto já foi gasto, o saldo restante e o que falta comprar em cada fase.',
    accent: '#4DA382',
    items: ['Orçamento x Realizado', 'Leitura de notas fiscais', 'Lista de compras por etapa'],
  },
  {
    icon: HardHat,
    title: 'Prestadores & Eletricistas',
    description: 'Calcule fios NBR 5410, crie orçamentos em PDF com sua marca e organize a agenda.',
    accent: 'var(--color-primary)',
    items: ['Dimensionador NBR 5410', 'Propostas em PDF', 'Divulgação no Connect'],
  },
  {
    icon: Briefcase,
    title: 'Arquitetos & Engenheiros',
    description: 'Centralize projetos, vistorias técnicas, diário de obra e aprovações de clientes.',
    accent: '#608BB8',
    items: ['Vistorias por disciplina', 'Relatórios em campo', 'Pendências e prazos'],
  },
  {
    icon: Building2,
    title: 'Construtoras',
    description: 'Acompanhe múltiplas obras simultâneas, equipes alocadas, compras e DRE por canteiro.',
    accent: '#C99542',
    items: ['Curva S e indicadores BI', 'Alocação de equipes', 'DRE por centro de custo'],
  },
];

export function ProfilesSection() {
  return (
    <section className="landing-section" id="para-quem">
      <div className="landing-container">
        <div className="section-header-left">
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-line" />
            <span>Para quem é</span>
          </div>
          <h2 className="landing-section-title">
            Feito para cada perfil da obra
          </h2>
          <p className="landing-section-subtitle">
            Ao escolher seu perfil no cadastro, os menus, widgets e calculadoras se ajustam automaticamente ao seu fluxo de trabalho.
          </p>
        </div>

        <div className="profiles-grid">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.title}
              className="lp-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 11,
                  background: 'var(--surface-tile-bg)',
                  border: '1px solid var(--surface-tile-border)',
                  color: profile.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <profile.icon size={20} />
              </div>

              <h3 style={{ fontSize: 17.5, fontWeight: 700, color: 'var(--text-main)', marginBottom: 8 }}>
                {profile.title}
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.55, margin: '0 0 18px 0' }}>
                {profile.description}
              </p>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: 14,
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {profile.items.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Check size={14} color={profile.accent} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 12.5, color: 'var(--text-main)', fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
