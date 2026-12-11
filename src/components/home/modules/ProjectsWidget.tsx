import { motion } from 'framer-motion';
import { Briefcase, Plus, FileSignature, CheckSquare, ChevronRight } from 'lucide-react';
import { useWorks } from '../../../contexts/WorksContext';

export function ProjectsWidget({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { works } = useWorks();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      transition={{ delay: 0.15 }}
      className="glass-panel card-mesh-gradient" 
      style={{ padding: 24, borderRadius: 24, marginBottom: 24, position: 'relative' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: 'var(--color-primary-alpha)', border: '1px solid rgba(255, 107, 0, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Briefcase size={22} color="var(--color-primary)" />
          </div>
          <div style={{ minWidth: 0 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-main)', margin: 0, lineHeight: 1.2 }}>Gestão de Projetos</h3>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', margin: '2px 0 0 0' }}>{works.length} obra(s) ativas</p>
          </div>
        </div>
        <button 
          onClick={() => onNavigate('controle-projetos')}
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Painel <ChevronRight size={14} />
        </button>
      </div>

      <button 
        className="btn-primary" 
        style={{ width: '100%', borderRadius: 12, fontSize: 14.5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 14 }}
        onClick={() => onNavigate('controle-projetos')}
      >
        <Plus size={18} /> Novo Projeto
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button 
          className="metric-tile"
          onClick={() => onNavigate('pendencias-tecnicas')}
          style={{ padding: '12px 8px', borderRadius: 12, color: 'var(--text-main)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}
        >
          <CheckSquare size={16} color="#F59E0B" /> Pendências
        </button>
        <button 
          className="metric-tile"
          onClick={() => onNavigate('relatorios')}
          style={{ padding: '12px 8px', borderRadius: 12, color: 'var(--text-main)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}
        >
          <FileSignature size={16} color="#3B82F6" /> Relatórios
        </button>
      </div>
    </motion.div>
  );
}
