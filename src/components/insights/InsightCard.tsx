import { motion } from 'framer-motion';
import type { Insight } from '../../hooks/useInsights';
import { ChevronRight } from 'lucide-react';

export function InsightCard({ insight, onClickAction }: { insight: Insight; onClickAction: (route: string) => void }) {
  const getPriorityMeta = (priority: string) => {
    switch (priority) {
      case 'critical':
        return { bg: 'var(--color-danger-bg)', color: 'var(--color-danger)', border: 'var(--color-danger)', label: 'Crítico' };
      case 'high':
        return { bg: 'var(--color-warning-bg)', color: 'var(--color-warning)', border: 'var(--color-warning)', label: 'Atenção' };
      case 'medium':
        return { bg: 'rgba(96, 139, 184, 0.14)', color: '#608BB8', border: '#608BB8', label: 'Importante' };
      case 'info':
      default:
        return { bg: 'var(--color-success-bg)', color: 'var(--color-success)', border: 'var(--color-success)', label: 'Dica' };
    }
  };

  const meta = getPriorityMeta(insight.priority);

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="glass-panel"
      style={{
        padding: 16,
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        borderLeft: `3px solid ${meta.border}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            backgroundColor: meta.bg,
            border: '1px solid var(--surface-tile-border)',
            color: meta.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {insight.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, gap: 8, flexWrap: 'wrap' }}>
            <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>{insight.title}</h4>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: meta.color,
                backgroundColor: meta.bg,
                padding: '2px 8px',
                borderRadius: 999,
                flexShrink: 0,
              }}
            >
              {meta.label}
            </span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.5, wordBreak: 'break-word' }}>
            {insight.description}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onClick={() => onClickAction(insight.actionRoute)}
          className="btn-subtle"
          style={{ color: 'var(--color-primary)' }}
        >
          {insight.suggestedAction}
          <ChevronRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}
