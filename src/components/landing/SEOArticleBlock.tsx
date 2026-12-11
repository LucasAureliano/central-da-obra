import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

interface SEOArticleBlockProps {
  onRegister?: () => void;
}

export function SEOArticleBlock({ onRegister }: SEOArticleBlockProps) {
  return (
    <section className="landing-section" style={{ paddingTop: 24, paddingBottom: 72 }}>
      <div className="landing-container">
        {/* Final Conversion CTA Card */}
        <div
          className="landing-card"
          style={{
            padding: '44px 28px',
            textAlign: 'center',
            alignItems: 'center',
            background:
              'radial-gradient(ellipse 80% 70% at 50% 0%, rgba(255, 107, 0, 0.16), transparent 65%), var(--surface-card-bg)',
            borderColor: 'rgba(255, 107, 0, 0.28)',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(255, 107, 0, 0.14)',
              color: '#FF6B00',
              fontSize: 12,
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            <Sparkles size={13} /> Pronto para começar
          </span>

          <h2
            className="landing-section-title"
            style={{ maxWidth: 620, margin: '0 auto 12px auto', fontSize: 'clamp(26px, 4vw, 38px)' }}
          >
            Comece sua próxima obra com <span className="text-gradient">precisão total</span>
          </h2>

          <p className="landing-section-subtitle" style={{ marginBottom: 28 }}>
            Crie sua conta gratuita em segundos e tenha calculadoras, orçamentos e IA sempre à mão.
          </p>

          <button
            type="button"
            onClick={onRegister}
            className="btn-landing-primary"
            style={{ padding: '0 32px', height: 50, fontSize: 16 }}
          >
            Criar Conta Grátis <ArrowRight size={18} />
          </button>
        </div>

        {/* Collapsible Technical Overview (Zero clutter by default, SEO-indexed) */}
        <details
          style={{
            maxWidth: 780,
            margin: '28px auto 0 auto',
            padding: '14px 20px',
            borderRadius: 16,
            background: 'var(--surface-tile-bg)',
            border: '1px solid var(--surface-tile-border)',
            color: 'var(--text-muted)',
            fontSize: 13.5,
          }}
        >
          <summary
            style={{
              cursor: 'pointer',
              fontWeight: 600,
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              listStyle: 'none',
            }}
          >
            <span>Sobre a metodologia CentralObra (ABNT, SINAPI, TCPO e RDO)</span>
            <ChevronDown size={16} />
          </summary>
          <div style={{ marginTop: 14, lineHeight: 1.7 }}>
            <p style={{ margin: '0 0 10px 0' }}>
              A <strong>CentralObra</strong> integra calculadoras baseadas nas normas da ABNT (como NBR 5410 e NBR
              6118), composições TCPO/SINAPI, Relatório Diário de Obra (RDO) e controle financeiro por centro de
              custos para proprietários, eletricistas, arquitetos, engenheiros e construtoras.
            </p>
            <p style={{ margin: 0 }}>
              O cálculo exato de concreto, alvenaria, revestimentos e fiação reduz desperdícios de até 8% no canteiro e
              mantém o cronograma físico-financeiro alinhado do projeto à entrega das chaves.
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}
