import React from 'react';
import { motion } from 'framer-motion';
import { HardHat, Briefcase, Home, Building2 } from 'lucide-react';

const profiles = [
  {
    icon: Home,
    title: 'Proprietários',
    description: 'Controle quanto você já gastou, o saldo restante e o que falta comprar.',
    color: '#10B981',
  },
  {
    icon: HardHat,
    title: 'Prestadores & Eletricistas',
    description: 'Calcule fios NBR 5410, crie orçamentos em PDF e organize sua agenda.',
    color: '#FF6B00',
  },
  {
    icon: Briefcase,
    title: 'Arquitetos & Engenheiros',
    description: 'Centralize projetos, vistorias técnicas, diário de obra e aprovações.',
    color: '#3B82F6',
  },
  {
    icon: Building2,
    title: 'Construtoras',
    description: 'Acompanhe múltiplas obras, equipes em campo, compras e DRE por canteiro.',
    color: '#8B5CF6',
  },
];

export function ProfilesSection() {
  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="landing-section" id="para-quem">
      <div className="landing-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="landing-section-title">
            Feito para <span className="text-gradient">cada perfil da obra</span>
          </h2>
          <p className="landing-section-subtitle">
            O menu e as ferramentas se adaptam automaticamente ao seu tipo de uso.
          </p>
        </motion.div>

        <div className="grid-cols-4">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.title}
              className="lp-card"
              onMouseMove={handleSpotlightMove}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  background: `${profile.color}1A`,
                  border: `1px solid ${profile.color}33`,
                  color: profile.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <profile.icon size={22} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-main)', marginBottom: 8 }}>
                {profile.title}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                {profile.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
