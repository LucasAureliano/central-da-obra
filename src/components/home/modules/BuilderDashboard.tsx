import { motion } from 'framer-motion';
import { ShoppingCart, Users, DollarSign, BarChart3, ChevronRight, MapPin, Calendar } from 'lucide-react';
import { InsightsWidget } from './InsightsWidget';
import { WorksManagementWidget } from './WorksManagementWidget';
import { LibraryWidget } from './LibraryWidget';
import { TipsWidget } from './TipsWidget';
import { ReorderableDashboardLayout } from './ReorderableDashboardLayout';

// ─── Widget inline: Centro de Operações ───────────────────────────────────────
function OperationsCenterWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
      className="glass-panel"
      style={{ padding: 20, borderRadius: 18, marginBottom: 24 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8, margin: 0, minWidth: 0 }}>
          <MapPin size={18} color="#608BB8" style={{ flexShrink: 0 }} />
          <span>Centro de Operações</span>
        </h3>
        <button
          onClick={() => onNavigate('centro-operacoes')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Abrir <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Comando Geral das Obras</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Indicadores em tempo real e mão de obra</span>
        </div>
        <button onClick={() => onNavigate('centro-operacoes')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Abrir
        </button>
      </div>
    </motion.div>
  );
}

// ─── Widget inline: Financeiro Corporativo ───────────────────────────────────
function CorporateFinanceWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15 }}
      className="glass-panel"
      style={{ padding: 20, borderRadius: 18, marginBottom: 24 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8, margin: 0, minWidth: 0 }}>
          <DollarSign size={18} color="var(--color-success)" style={{ flexShrink: 0 }} />
          <span>Financeiro Corporativo</span>
        </h3>
        <button
          onClick={() => onNavigate('financeiro-corporativo')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          DRE & Fluxo <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>DRE por Centro de Custo</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Margem de lucro por obra e despesas</span>
        </div>
        <button onClick={() => onNavigate('financeiro-corporativo')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Ver DRE
        </button>
      </div>
    </motion.div>
  );
}

// ─── Widget inline: Gestão de Equipes ─────────────────────────────────────────
function TeamsWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-panel"
      style={{ padding: 20, borderRadius: 18, marginBottom: 24 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8, margin: 0, minWidth: 0 }}>
          <Users size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
          <span>Equipes & Mão de Obra</span>
        </h3>
        <button
          onClick={() => onNavigate('equipe')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Alocar Equipes <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Distribuição nos Canteiros</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Movimentação e cadastro de equipes</span>
        </div>
        <button onClick={() => onNavigate('equipe')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Equipes
        </button>
      </div>
    </motion.div>
  );
}

// ─── Widget inline: Centro de Compras ─────────────────────────────────────────
function ProcurementWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.25 }}
      className="glass-panel"
      style={{ padding: 20, borderRadius: 18, marginBottom: 24 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8, margin: 0, minWidth: 0 }}>
          <ShoppingCart size={18} color="#C99542" style={{ flexShrink: 0 }} />
          <span>Centro de Compras</span>
        </h3>
        <button
          onClick={() => onNavigate('centro-compras')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Ver Cotações <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Fluxo em 6 Etapas</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Da solicitação até a conferência de insumos</span>
        </div>
        <button onClick={() => onNavigate('centro-compras')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Compras
        </button>
      </div>
    </motion.div>
  );
}

// ─── Widget inline: Indicadores BI ────────────────────────────────────────────
function BIWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
      className="glass-panel"
      style={{ padding: 20, borderRadius: 18, marginBottom: 24 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8, margin: 0, minWidth: 0 }}>
          <BarChart3 size={18} color="#608BB8" style={{ flexShrink: 0 }} />
          <span>Indicadores BI (Curva S)</span>
        </h3>
        <button
          onClick={() => onNavigate('indicadores-bi')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Curva S <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Avanço Físico x Financeiro</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Desempenho consolidado de obras</span>
        </div>
        <button onClick={() => onNavigate('indicadores-bi')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Abrir BI
        </button>
      </div>
    </motion.div>
  );
}

// ─── Widget inline: Agenda Corporativa ─────────────────────────────────────────
function CorporateScheduleWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.27 }}
      className="glass-panel"
      style={{ padding: 20, borderRadius: 18, marginBottom: 24 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8, margin: 0, minWidth: 0 }}>
          <Calendar size={18} color="#C99542" style={{ flexShrink: 0 }} />
          <span>Agenda Corporativa</span>
        </h3>
        <button
          onClick={() => onNavigate('agenda-completa')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Eventos Globais <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Reuniões, Concretagens e Compras</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Cronograma executivo</span>
        </div>
        <button onClick={() => onNavigate('agenda-completa')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Abrir Agenda
        </button>
      </div>
    </motion.div>
  );
}

// ─── Dashboard principal da Construtora ───────────────────────────────────────
export function BuilderDashboard({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const DEFAULT_ORDER = [
    'operacoes',
    'obras',
    'indicadores'
  ];

  const WIDGET_NAMES = {
    operacoes:   'Centro de Operações',
    obras:       'Obras Ativas',
    financeiro:  'Financeiro Corporativo',
    equipes:     'Equipes',
    compras:     'Centro de Compras',
    agenda:      'Agenda Corporativa',
    biblioteca:  'Biblioteca Técnica',
    indicadores: 'Indicadores BI',
    dicas:       'Dicas',
  };

  const renderWidget = (id: string) => {
    switch (id) {
      case 'operacoes':   return <OperationsCenterWidget onNavigate={onNavigate} key="operacoes" />;
      case 'obras':       return <WorksManagementWidget onNavigate={onNavigate} key="obras" />;
      case 'financeiro':  return <CorporateFinanceWidget onNavigate={onNavigate} key="financeiro" />;
      case 'equipes':     return <TeamsWidget onNavigate={onNavigate} key="equipes" />;
      case 'compras':     return <ProcurementWidget onNavigate={onNavigate} key="compras" />;
      case 'agenda':      return <CorporateScheduleWidget onNavigate={onNavigate} key="agenda" />;
      case 'biblioteca':  return <LibraryWidget onNavigate={onNavigate} key="biblioteca" />;
      case 'indicadores': return <BIWidget onNavigate={onNavigate} key="indicadores" />;
      case 'dicas':       return <TipsWidget onNavigate={onNavigate} key="dicas" />;
      default:            return null;
    }
  };

  return (
    <ReorderableDashboardLayout
      defaultOrder={DEFAULT_ORDER}
      renderWidget={renderWidget}
      widgetNames={WIDGET_NAMES}
    >
      <InsightsWidget onNavigate={onNavigate} />
    </ReorderableDashboardLayout>
  );
}
