import { motion } from 'framer-motion';
import { ClipboardList, ChevronRight, Palette, Lightbulb, MapPin, Zap, Droplet, Cpu, Hammer } from 'lucide-react';
import { InsightsWidget } from './InsightsWidget';
import { ProjectsWidget } from './ProjectsWidget';
import { LibraryWidget } from './LibraryWidget';
import { TipsWidget } from './TipsWidget';
import { AgendaWidget } from './AgendaWidget';
import { CalculatorsCentralWidget } from './CalculatorsCentralWidget';
import { ReorderableDashboardLayout } from './ReorderableDashboardLayout';

// --------------------------------------------------------------------------------------
// Widget inline: Studio de Interiores
// --------------------------------------------------------------------------------------
function InteriorDesignWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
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
          <Palette size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
          <span>Studio de Interiores</span>
        </h3>
        <button
          onClick={() => onNavigate('studio-interiores')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Explorar <ChevronRight size={14} />
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button
          className="metric-tile"
          onClick={() => onNavigate('studio-interiores')}
          style={{ padding: 12, borderRadius: 14, textAlign: 'left', cursor: 'pointer' }}
        >
          <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-main)', display: 'block' }}>Inspirações</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Projetos em alta</span>
        </button>

        <button
          className="metric-tile"
          onClick={() => onNavigate('studio-interiores')}
          style={{ padding: 12, borderRadius: 14, textAlign: 'left', cursor: 'pointer' }}
        >
          <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-main)', display: 'block' }}>Moodboards</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Materiais e cores</span>
        </button>
      </div>
    </motion.div>
  );
}

// --------------------------------------------------------------------------------------
// Widget inline: Projetos Complementares
// --------------------------------------------------------------------------------------
function EngineeringProjectsWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-panel"
      style={{ padding: 20, borderRadius: 18, marginBottom: 24 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8, margin: 0 }}>
          <Zap size={18} color="#608BB8" />
          Projetos Complementares
        </h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
        {/* Luminotécnico */}
        <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div style={{ backgroundColor: 'rgba(201, 149, 66, 0.14)', padding: 8, borderRadius: 10, flexShrink: 0 }}>
              <Lightbulb size={18} color="#C99542" />
            </div>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Luminotécnico</span>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Cálculo de Lux e Lumens</span>
            </div>
          </div>
          <button onClick={() => onNavigate('projeto-luminotecnico')} className="btn-subtle" style={{ flexShrink: 0 }}>Abrir</button>
        </div>

        {/* Elétrico */}
        <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div style={{ backgroundColor: 'var(--color-primary-alpha)', padding: 8, borderRadius: 10, flexShrink: 0 }}>
              <Zap size={18} color="var(--color-primary)" />
            </div>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Elétrico</span>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Quadro de Cargas, TUGs</span>
            </div>
          </div>
          <button onClick={() => onNavigate('projeto-eletrico')} className="btn-subtle" style={{ flexShrink: 0 }}>Abrir</button>
        </div>

        {/* Hidráulico */}
        <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div style={{ backgroundColor: 'rgba(96, 139, 184, 0.14)', padding: 8, borderRadius: 10, flexShrink: 0 }}>
              <Droplet size={18} color="#608BB8" />
            </div>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Hidráulico</span>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Mapeamento de Pontos</span>
            </div>
          </div>
          <button onClick={() => onNavigate('projeto-hidraulico')} className="btn-subtle" style={{ flexShrink: 0 }}>Abrir</button>
        </div>

        {/* Automação */}
        <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div style={{ backgroundColor: 'rgba(77, 163, 130, 0.14)', padding: 8, borderRadius: 10, flexShrink: 0 }}>
              <Cpu size={18} color="#4DA382" />
            </div>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Automação (Smart)</span>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Dispositivos e Cenas</span>
            </div>
          </div>
          <button onClick={() => onNavigate('projeto-automacao')} className="btn-subtle" style={{ flexShrink: 0 }}>Abrir</button>
        </div>

        {/* Marcenaria */}
        <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div style={{ backgroundColor: 'rgba(139, 149, 165, 0.14)', padding: 8, borderRadius: 10, flexShrink: 0 }}>
              <Hammer size={18} color="#8B95A5" />
            </div>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Marcenaria</span>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Móveis Sob Medida</span>
            </div>
          </div>
          <button onClick={() => onNavigate('projeto-marcenaria')} className="btn-subtle" style={{ flexShrink: 0 }}>Abrir</button>
        </div>
      </div>
    </motion.div>
  );
}

// --------------------------------------------------------------------------------------
// Widget inline: Acompanhamento de Obras
// --------------------------------------------------------------------------------------
function SiteVisitsWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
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
          <MapPin size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
          <span>Acompanhamento de Obras</span>
        </h3>
        <button
          onClick={() => onNavigate('acompanhamento-obras')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Visitas <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Visitas Técnicas & Laudos PDF</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Registro de campo e relatórios técnicos</span>
        </div>
        <button onClick={() => onNavigate('acompanhamento-obras')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          + Visita
        </button>
      </div>
    </motion.div>
  );
}

// --------------------------------------------------------------------------------------
// Widget inline: Vistorias Técnicas
// --------------------------------------------------------------------------------------
function InspectionsWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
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
          <ClipboardList size={18} color="#608BB8" style={{ flexShrink: 0 }} />
          <span>Vistorias Técnicas</span>
        </h3>
        <button
          onClick={() => onNavigate('vistorias')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Ver Todas <ChevronRight size={14} />
        </button>
      </div>

      <div className="metric-tile" style={{ padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>Checklist por Disciplina</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Fundação, estrutura, acabamento e instalações</span>
        </div>
        <button onClick={() => onNavigate('vistorias')} className="btn-subtle" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Vistorias
        </button>
      </div>
    </motion.div>
  );
}

// --------------------------------------------------------------------------------------
// Dashboard principal do Arquiteto
// --------------------------------------------------------------------------------------
export function ArchitectDashboard({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const DEFAULT_ORDER = [
    'projetos',
    'acompanhamento',
    'agenda',
    'projetos-complementares',
    'calculadoras'
  ];

  const WIDGET_NAMES = {
    projetos:            'Gestão de Projetos',
    acompanhamento:      'Acompanhamento de Obras',
    agenda:              'Agenda Técnica',
    vistorias:           'Vistorias Técnicas',
    'studio-interiores': 'Studio de Interiores',
    'projetos-complementares': 'Projetos Complementares',
    biblioteca:          'Biblioteca Técnica',
    dicas:               'Dicas',
    calculadoras:        'Calculadoras',
  };

  const renderWidget = (id: string) => {
    switch (id) {
      case 'projetos':            return <ProjectsWidget onNavigate={onNavigate} key="projetos" />;
      case 'acompanhamento':      return <SiteVisitsWidget onNavigate={onNavigate} key="acompanhamento" />;
      case 'agenda':              return <AgendaWidget onNavigate={onNavigate} key="agenda" />;
      case 'vistorias':           return <InspectionsWidget onNavigate={onNavigate} key="vistorias" />;
      case 'studio-interiores':   return <InteriorDesignWidget onNavigate={onNavigate} key="studio-interiores" />;
      case 'projetos-complementares': return <EngineeringProjectsWidget onNavigate={onNavigate} key="projetos-complementares" />;
      case 'biblioteca':         return <LibraryWidget onNavigate={onNavigate} key="biblioteca" />;
      case 'dicas':              return <TipsWidget onNavigate={onNavigate} key="dicas" />;
      case 'calculadoras':       return <CalculatorsCentralWidget onNavigate={onNavigate} key="calculadoras" />;
      default:                    return null;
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
