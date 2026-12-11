import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Crown, Sparkles, Building2, Bot } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { PLANS_CONFIG } from '../../config/plans';

interface PricingSectionProps {
  onSubscribe: () => void;
  billingCycle?: 'mensal' | 'anual';
  setBillingCycle?: (cycle: 'mensal' | 'anual') => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSubscribe,
  billingCycle: propBillingCycle,
  setBillingCycle: propSetBillingCycle,
}) => {
  const [internalBillingCycle, setInternalBillingCycle] = React.useState<'mensal' | 'anual'>('mensal');
  const billingCycle = propBillingCycle ?? internalBillingCycle;
  const setBillingCycle = propSetBillingCycle ?? setInternalBillingCycle;
  const { profile } = useAuth();
  const role = profile?.role || 'owner';

  const rolePlans = PLANS_CONFIG[role];

  const starterMonthly = rolePlans.starter ? rolePlans.starter.monthlyPrice : 29.9;
  const starterYearly = rolePlans.starter ? rolePlans.starter.yearlyPrice / 12 : 24.9;

  const proMonthly = rolePlans.pro ? rolePlans.pro.monthlyPrice : 49.9;
  const proYearly = rolePlans.pro ? rolePlans.pro.yearlyPrice / 12 : 39.9;

  const businessMonthly = rolePlans.business ? rolePlans.business.monthlyPrice : 99.9;
  const businessYearly = rolePlans.business ? rolePlans.business.yearlyPrice / 12 : 79.9;

  const formatMoney = (v: number) => v.toFixed(2).replace('.', ',');

  return (
    <section className="landing-section" id="planos">
      <div className="landing-container">
        <div className="section-header" style={{ marginBottom: 40 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: 'rgba(255, 107, 0, 0.12)',
              border: '1px solid rgba(255, 107, 0, 0.25)',
              color: '#FF6B00',
              fontWeight: 700,
              fontSize: 12.5,
              marginBottom: 16,
              letterSpacing: 0.6,
              textTransform: 'uppercase',
            }}
          >
            <Crown size={14} /> Planos Flexíveis
          </div>
          <h2 className="landing-section-title">
            Escolha o plano ideal <span className="text-gradient">para sua obra</span>
          </h2>
          <p className="landing-section-subtitle">
            Comece gratuitamente e evolua conforme o tamanho dos seus projetos.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 28 }}>
            <div
              style={{
                display: 'flex',
                backgroundColor: 'var(--surface-tile-bg)',
                padding: 5,
                borderRadius: 999,
                border: '1px solid var(--surface-card-border)',
              }}
            >
              <button
                type="button"
                onClick={() => setBillingCycle('mensal')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 700,
                  backgroundColor: billingCycle === 'mensal' ? 'var(--color-primary)' : 'transparent',
                  color: billingCycle === 'mensal' ? '#FFF' : 'var(--text-muted)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                Mensal
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('anual')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 700,
                  backgroundColor: billingCycle === 'anual' ? 'var(--color-primary)' : 'transparent',
                  color: billingCycle === 'anual' ? '#FFF' : 'var(--text-muted)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                Anual{' '}
                <span
                  style={{
                    backgroundColor: billingCycle === 'anual' ? 'rgba(255,255,255,0.22)' : 'rgba(16,185,129,0.14)',
                    color: billingCycle === 'anual' ? '#FFF' : '#10B981',
                    padding: '2px 8px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  -20%
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="pricing-grid">
          {/* FREE */}
          <motion.div whileHover={{ y: -4 }} className="landing-card" style={{ padding: 26 }}>
            <div style={{ marginBottom: 18 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-main)' }}>Gratuito</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 6, marginBottom: 0 }}>
                Essencial para começar.
              </p>
            </div>
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ 0
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
              {['1 Obra Ativa', 'Calculadoras Básicas', 'Financeiro Simples', 'PDF com Logomarca'].map((feature) => (
                <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={17} color="var(--text-muted)" style={{ flexShrink: 0, opacity: 0.7 }} />
                  <span style={{ fontSize: 14, color: 'var(--text-main)', fontWeight: 500 }}>{feature}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{ width: '100%', marginTop: 28, height: 46, borderRadius: 14 }}
              onClick={onSubscribe}
            >
              Começar Grátis
            </button>
          </motion.div>

          {/* BASIC */}
          <motion.div
            whileHover={{ y: -4 }}
            className="landing-card"
            style={{ padding: 26, borderColor: 'rgba(59, 130, 246, 0.3)' }}
          >
            <div style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-main)' }}>Básico</h3>
                <span
                  style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.14)',
                    color: '#3B82F6',
                    padding: '3px 10px',
                    borderRadius: 999,
                    fontSize: 10.5,
                    fontWeight: 800,
                  }}
                >
                  NOVO
                </span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 6, marginBottom: 0 }}>
                Para obras e serviços recorrentes.
              </p>
            </div>
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 34, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ {formatMoney(billingCycle === 'anual' ? starterYearly : starterMonthly)}
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
              {['3 Obras Simultâneas', '15 Orçamentos / mês', '30 Clientes no CRM', 'Selo Verificado Connect'].map((feature) => (
                <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={17} color="#3B82F6" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'var(--text-main)', fontWeight: 500 }}>{feature}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{
                width: '100%',
                marginTop: 28,
                height: 46,
                borderRadius: 14,
                color: '#3B82F6',
                borderColor: 'rgba(59, 130, 246, 0.35)',
                backgroundColor: 'rgba(59, 130, 246, 0.08)',
              }}
              onClick={onSubscribe}
            >
              Assinar Básico
            </button>
          </motion.div>

          {/* PRO (Highlighted) */}
          <motion.div
            whileHover={{ y: -6 }}
            className="landing-card"
            style={{
              padding: 26,
              border: '1.5px solid rgba(255, 107, 0, 0.6)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 18px 42px -12px rgba(255, 107, 0, 0.25)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: 'linear-gradient(90deg, #FF6B00, #FFA057)',
              }}
            />
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <h3 style={{ fontSize: 22, fontWeight: 900, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  PRO <Crown size={18} color="#F59E0B" />
                </h3>
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF7A1A, #EA580C)',
                    color: '#FFF',
                    padding: '4px 10px',
                    borderRadius: 999,
                    fontSize: 10.5,
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Sparkles size={11} /> Popular
                </span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 6, marginBottom: 0 }}>
                Escala máxima com IA & Destaque.
              </p>
            </div>
            <div style={{ marginBottom: 18 }}>
              <span style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ {formatMoney(billingCycle === 'anual' ? proYearly : proMonthly)}
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/mês</span>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255, 107, 0, 0.1)',
                padding: '10px 12px',
                borderRadius: 12,
                marginBottom: 16,
                border: '1px solid rgba(255, 107, 0, 0.22)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Bot size={16} color="#FF6B00" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-main)' }}>
                Copilot IA + OCR de Notas Incluso
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
              {['10 Obras + PDF White-Label', 'Orçamentos Ilimitados', '+80 Calculadoras Técnicas', 'Topo do Radar Connect (+10x)'].map(
                (feature) => (
                  <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={17} color="#10B981" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 14, color: 'var(--text-main)', fontWeight: 600 }}>{feature}</span>
                  </div>
                )
              )}
            </div>
            <button
              type="button"
              className="btn-landing-primary"
              style={{ width: '100%', marginTop: 28, height: 46, borderRadius: 14 }}
              onClick={onSubscribe}
            >
              Assinar PRO
            </button>
          </motion.div>

          {/* BUSINESS */}
          <motion.div whileHover={{ y: -4 }} className="landing-card" style={{ padding: 26 }}>
            <div style={{ marginBottom: 18 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                Business <Building2 size={18} color="#8B5CF6" />
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 6, marginBottom: 0 }}>
                Para construtoras e equipes.
              </p>
            </div>
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 34, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ {formatMoney(billingCycle === 'anual' ? businessYearly : businessMonthly)}
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
              {['Obras Ilimitadas', 'Gestão de Equipes e Permissões', 'BI Curva S & DRE Consolidado', 'Posição TOP 1 Regional Connect'].map(
                (feature) => (
                  <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={17} color="#8B5CF6" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 14, color: 'var(--text-main)', fontWeight: 500 }}>{feature}</span>
                  </div>
                )
              )}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{
                width: '100%',
                marginTop: 28,
                height: 46,
                borderRadius: 14,
                color: '#A78BFA',
                borderColor: 'rgba(139, 92, 246, 0.35)',
                backgroundColor: 'rgba(139, 92, 246, 0.08)',
              }}
              onClick={onSubscribe}
            >
              Assinar Business
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
