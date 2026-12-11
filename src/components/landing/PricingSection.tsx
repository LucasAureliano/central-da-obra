import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Crown, Building2 } from 'lucide-react';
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

  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="landing-section" id="planos">
      <div className="landing-container">
        <div className="section-header" style={{ marginBottom: 38 }}>
          <h2 className="landing-section-title">
            Planos claros e <span className="text-gradient">sem surpresas</span>
          </h2>
          <p className="landing-section-subtitle">
            Comece no gratuito e faça upgrade apenas quando precisar de mais obras ou recursos.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
            <div
              style={{
                display: 'inline-flex',
                backgroundColor: 'var(--surface-tile-bg)',
                padding: 4,
                borderRadius: 999,
                border: '1px solid var(--surface-card-border)',
              }}
            >
              {(['mensal', 'anual'] as const).map((cycle) => {
                const active = billingCycle === cycle;
                return (
                  <button
                    key={cycle}
                    type="button"
                    onClick={() => setBillingCycle(cycle)}
                    style={{
                      position: 'relative',
                      padding: '9px 20px',
                      borderRadius: 999,
                      fontSize: 14,
                      fontWeight: 700,
                      border: 'none',
                      background: 'transparent',
                      color: active ? '#FFF' : 'var(--text-muted)',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="billing-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 999,
                          background: 'var(--color-primary)',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>
                      {cycle === 'mensal' ? 'Mensal' : 'Anual'}
                    </span>
                    {cycle === 'anual' && (
                      <span
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          backgroundColor: active ? 'rgba(255,255,255,0.22)' : 'rgba(16,185,129,0.14)',
                          color: active ? '#FFF' : '#10B981',
                          padding: '2px 7px',
                          borderRadius: 999,
                          fontSize: 10.5,
                          fontWeight: 800,
                        }}
                      >
                        -20%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pricing-grid">
          {/* FREE */}
          <div className="lp-card" onMouseMove={handleSpotlightMove}>
            <h3 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text-main)' }}>Gratuito</h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Para testar e organizar 1 obra.
            </p>
            <div style={{ marginBottom: 22 }}>
              <span style={{ fontSize: 34, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ 0
              </span>
              <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
              {['1 Obra Ativa', 'Calculadoras Básicas', 'Financeiro Simples', 'PDF com Logomarca'].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <CheckCircle2 size={16} color="var(--text-muted)" style={{ flexShrink: 0, opacity: 0.7 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)' }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{ width: '100%', marginTop: 24, height: 44, borderRadius: 12 }}
              onClick={onSubscribe}
            >
              Começar Grátis
            </button>
          </div>

          {/* BASIC */}
          <div className="lp-card" onMouseMove={handleSpotlightMove}>
            <h3 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text-main)' }}>Básico</h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Para reformas e serviços recorrentes.
            </p>
            <div style={{ marginBottom: 22 }}>
              <span style={{ fontSize: 32, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ {formatMoney(billingCycle === 'anual' ? starterYearly : starterMonthly)}
              </span>
              <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
              {['3 Obras Simultâneas', '15 Orçamentos / mês', '30 Clientes no CRM', 'Selo Verificado Connect'].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <CheckCircle2 size={16} color="#3B82F6" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)' }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{ width: '100%', marginTop: 24, height: 44, borderRadius: 12 }}
              onClick={onSubscribe}
            >
              Assinar Básico
            </button>
          </div>

          {/* PRO */}
          <div
            className="lp-card"
            onMouseMove={handleSpotlightMove}
            style={{
              border: '1.5px solid rgba(255, 107, 0, 0.58)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 16px 36px -10px rgba(255, 107, 0, 0.22)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                PRO <Crown size={17} color="#F59E0B" />
              </h3>
              <span
                style={{
                  background: 'var(--color-primary)',
                  color: '#FFF',
                  padding: '3px 9px',
                  borderRadius: 999,
                  fontSize: 10.5,
                  fontWeight: 800,
                }}
              >
                Recomendado
              </span>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Uso completo com IA, PDF e destaque.
            </p>
            <div style={{ marginBottom: 22 }}>
              <span style={{ fontSize: 34, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ {formatMoney(billingCycle === 'anual' ? proYearly : proMonthly)}
              </span>
              <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
              {[
                '10 Obras + PDF White-Label',
                'Orçamentos Ilimitados',
                'Copilot IA + Leitura de Notas',
                'Destaque no Radar Connect',
              ].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <CheckCircle2 size={16} color="#10B981" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)', fontWeight: 600 }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-primary"
              style={{ width: '100%', marginTop: 24, height: 44, borderRadius: 12 }}
              onClick={onSubscribe}
            >
              Assinar PRO
            </button>
          </div>

          {/* BUSINESS */}
          <div className="lp-card" onMouseMove={handleSpotlightMove}>
            <h3 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
              Business <Building2 size={17} color="#8B5CF6" />
            </h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Para construtoras e escritórios.
            </p>
            <div style={{ marginBottom: 22 }}>
              <span style={{ fontSize: 32, fontWeight: 900, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                R$ {formatMoney(billingCycle === 'anual' ? businessYearly : businessMonthly)}
              </span>
              <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
              {[
                'Obras Ilimitadas',
                'Equipes e Permissões',
                'BI Curva S & DRE por Obra',
                'Posição TOP 1 Regional',
              ].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <CheckCircle2 size={16} color="#8B5CF6" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)' }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{ width: '100%', marginTop: 24, height: 44, borderRadius: 12 }}
              onClick={onSubscribe}
            >
              Assinar Business
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
