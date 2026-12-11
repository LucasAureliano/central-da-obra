import { motion } from 'framer-motion';
import { PieChart, Bot, Users, Layers, Zap, Droplets, Lightbulb, Palette, Cpu, Star, CheckCircle2 } from 'lucide-react';

export function FeaturesGridSection() {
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
            Tudo que você precisa em <span className="text-gradient">um só lugar</span>
          </h2>
          <p className="landing-section-subtitle">
            Menos planilhas soltas, mais controle físico-financeiro em tempo real.
          </p>
        </motion.div>

        <div className="bento-grid">
          {/* Card 1: Raio-X Financeiro & Cronograma */}
          <motion.div
            className="landing-card col-span-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div className="card-icon-wrapper" style={{ marginBottom: 0, color: '#10B981', background: 'rgba(16, 185, 129, 0.14)' }}>
                <PieChart size={22} />
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#10B981', background: 'rgba(16, 185, 129, 0.12)', padding: '4px 10px', borderRadius: 999 }}>
                Tempo Real
              </span>
            </div>
            <h3 className="card-title">Raio-X Financeiro & Cronograma</h3>
            <p className="card-description" style={{ marginBottom: 18 }}>
              Alertas automáticos de orçamento e etapas ligadas diretamente à lista de compras.
            </p>
            <div style={{ marginTop: 'auto', padding: 14, borderRadius: 14, background: 'var(--surface-tile-bg)', border: '1px solid var(--surface-tile-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)' }}>Etapa: Acabamento & Elétrica</span>
                <strong style={{ color: '#10B981' }}>Dentro do previsto</strong>
              </div>
              <div style={{ height: 7, borderRadius: 4, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                <div style={{ width: '74%', height: '100%', background: 'linear-gradient(90deg, #10B981, #34D399)', borderRadius: 4 }} />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Assistente IA 2.0 */}
          <motion.div
            className="landing-card col-span-5"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <div className="card-icon-wrapper" style={{ color: '#FF6B00', background: 'rgba(255, 107, 0, 0.14)' }}>
              <Bot size={22} />
            </div>
            <h3 className="card-title">Assistente IA & OCR</h3>
            <p className="card-description" style={{ marginBottom: 18 }}>
              Fotografe notas fiscais ou pergunte dúvidas técnicas e salve direto na obra.
            </p>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--surface-tile-bg)', border: '1px solid var(--surface-tile-border)', fontSize: 12.5, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={14} color="#10B981" /> Nota Fiscal transcrita (R$ 1.480)
              </div>
            </div>
          </motion.div>

          {/* Card 3: CentralObra Connect */}
          <motion.div
            className="landing-card col-span-5"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.12 }}
          >
            <div className="card-icon-wrapper" style={{ color: '#8B5CF6', background: 'rgba(139, 92, 246, 0.14)' }}>
              <Users size={22} />
            </div>
            <h3 className="card-title">CentralObra Connect</h3>
            <p className="card-description" style={{ marginBottom: 18 }}>
              Portfólio público, avaliações verificadas e gerador de artes para atrair clientes.
            </p>
            <div style={{ marginTop: 'auto', padding: '10px 14px', borderRadius: 12, background: 'var(--surface-tile-bg)', border: '1px solid var(--surface-tile-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-main)' }}>Perfil Verificado PRO</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5, fontWeight: 700, color: '#F59E0B' }}>
                <Star size={14} fill="#F59E0B" color="#F59E0B" /> 4.9
              </span>
            </div>
          </motion.div>

          {/* Card 4: Projetos Complementares & NBR */}
          <motion.div
            className="landing-card col-span-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
          >
            <div className="card-icon-wrapper" style={{ color: '#3B82F6', background: 'rgba(59, 130, 246, 0.14)' }}>
              <Layers size={22} />
            </div>
            <h3 className="card-title">Projetos Complementares & Elétrica</h3>
            <p className="card-description" style={{ marginBottom: 18 }}>
              Módulos dedicados por disciplina para planejar com precisão técnica.
            </p>
            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[
                { label: 'Elétrica NBR 5410', icon: Zap, color: '#F59E0B' },
                { label: 'Hidráulica', icon: Droplets, color: '#0EA5E9' },
                { label: 'Luminotécnico', icon: Lightbulb, color: '#EAB308' },
                { label: 'Interiores', icon: Palette, color: '#EC4899' },
                { label: 'Automação', icon: Cpu, color: '#10B981' },
              ].map((disc) => (
                <span
                  key={disc.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'var(--surface-tile-bg)',
                    border: '1px solid var(--surface-tile-border)',
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text-main)',
                  }}
                >
                  <disc.icon size={13} color={disc.color} /> {disc.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
