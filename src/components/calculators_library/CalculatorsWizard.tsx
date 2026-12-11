import { useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { Search, BrickWall, Droplet, Layers, LayoutGrid, PaintRoller, Brush, Home, Umbrella, Zap, Droplets, Sparkles, Box, X, Calculator, Lightbulb, Ruler } from 'lucide-react';
import { MasonryCalc } from './MasonryCalc';
import { ConcreteMixCalc } from './ConcreteMixCalc';
import { IsolatedFootingCalc } from './IsolatedFootingCalc';
import { FloorTileCalc } from './FloorTileCalc';
import { WallPaintCalc } from './WallPaintCalc';
import { TextureCalc } from './TextureCalc';
import { RoofingCalc } from './RoofingCalc';
import { WaterproofingCalc } from './WaterproofingCalc';
import { ElectricalCalc } from './ElectricalCalc';
import { PlumbingCalc } from './PlumbingCalc';
import { DrywallCalc } from './DrywallCalc';
import { PlasterCalc } from './PlasterCalc';
import { LightingCalc } from './LightingCalc';
import { BlondelCalc } from './BlondelCalc';
import { WireSizingElectricianCalc } from './WireSizingElectricianCalc';

type CalcId = 'masonry' | 'concrete-mix' | 'isolated-footing' | 'floor' | 'paint' | 'texture' | 'roofing' | 'waterproofing' | 'electrical' | 'wire-sizing' | 'plumbing' | 'drywall' | 'plaster' | 'lighting' | 'blondel' | null;

interface CalculatorsWizardProps {
  onNavigate: (tab: string, param?: string) => void;
  initialQuery?: string;
}

import { useAuth } from '../../contexts/AuthContext';

export function CalculatorsWizard({ onNavigate, initialQuery }: CalculatorsWizardProps) {
  const { profile } = useAuth();
  const [activeCalc, setActiveCalc] = useState<CalcId>(null);
  const [search, setSearch] = useState(initialQuery || '');

  const db = [
    { id: 'paint', title: 'Pintura', desc: 'Paredes, tetos e fachadas', icon: <PaintRoller size={22} color="#D97745" />, cat: 'Acabamentos' },
    { id: 'floor', title: 'Piso e Porcelanato', desc: 'Revestimentos cerâmicos', icon: <LayoutGrid size={22} color="#4DA382" />, cat: 'Acabamentos' },
    { id: 'concrete-mix', title: 'Traço de Concreto', desc: 'Cimento, areia e brita', icon: <Droplet size={22} color="#608BB8" />, cat: 'Estrutura' },
    { id: 'masonry', title: 'Alvenaria', desc: 'Blocos e tijolos', icon: <BrickWall size={22} color="#C99542" />, cat: 'Alvenaria' },
    { id: 'isolated-footing', title: 'Fundação / Sapata', desc: 'Cálculo de base', icon: <Box size={22} color="#8B95A5" />, cat: 'Estrutura' },
    { id: 'roofing', title: 'Cobertura', desc: 'Telhas e estrutura', icon: <Home size={22} color="#C99542" />, cat: 'Cobertura' },
    { id: 'drywall', title: 'Drywall', desc: 'Chapas e perfis', icon: <Layers size={22} color="#8B95A5" />, cat: 'Gesso' },
    { id: 'plaster', title: 'Gesso', desc: 'Plaquinhas e sanca', icon: <Sparkles size={22} color="#8B95A5" />, cat: 'Gesso' },
    { id: 'waterproofing', title: 'Impermeabilização', desc: 'Áreas molhadas', icon: <Umbrella size={22} color="#608BB8" />, cat: 'Impermeabilização' },
    { id: 'wire-sizing', title: 'Dimensionamento de Fios & Cargas', desc: 'NBR 5410, Metragem, Queda de Tensão & Chuveiros', icon: <Zap size={22} color="#D97745" />, cat: 'Instalações' },
    { id: 'electrical', title: 'Elétrica', desc: 'Fios e conduítes', icon: <Zap size={22} color="#C99542" />, cat: 'Instalações' },
    { id: 'plumbing', title: 'Hidráulica', desc: 'Água e esgoto', icon: <Droplets size={22} color="#608BB8" />, cat: 'Instalações' },
    { id: 'texture', title: 'Textura e Grafiato', desc: 'Acabamentos', icon: <Brush size={22} color="#D97745" />, cat: 'Acabamentos' },
    { id: 'lighting', title: 'Iluminação', desc: 'Cálculo luminotécnico', icon: <Lightbulb size={22} color="#C99542" />, cat: 'Arquitetura' },
    { id: 'blondel', title: 'Escada (Blondel)', desc: 'Degraus e pisada', icon: <Ruler size={22} color="#8B95A5" />, cat: 'Arquitetura' }
  ] as const;

  const complexIds = ['concrete-mix', 'isolated-footing', 'blondel'];
  const allowedDb = profile?.role === 'owner' 
    ? db.filter(c => !complexIds.includes(c.id))
    : db;

  if (activeCalc === 'masonry') return <MasonryCalc onBack={() => setActiveCalc(null)} onNavigate={onNavigate} />;
  if (activeCalc === 'concrete-mix') return <ConcreteMixCalc onBack={() => setActiveCalc(null)} onNavigate={onNavigate} />;
  if (activeCalc === 'isolated-footing') return <IsolatedFootingCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'floor') return <FloorTileCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'paint') return <WallPaintCalc onBack={() => setActiveCalc(null)} onNavigate={onNavigate} />;
  if (activeCalc === 'texture') return <TextureCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'roofing') return <RoofingCalc onBack={() => setActiveCalc(null)} onNavigate={onNavigate} />;
  if (activeCalc === 'waterproofing') return <WaterproofingCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'wire-sizing') return <WireSizingElectricianCalc onBack={() => setActiveCalc(null)} onNavigate={onNavigate} />;
  if (activeCalc === 'electrical') return <ElectricalCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'plumbing') return <PlumbingCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'drywall') return <DrywallCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'plaster') return <PlasterCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'lighting') return <LightingCalc onBack={() => setActiveCalc(null)} />;
  if (activeCalc === 'blondel') return <BlondelCalc onBack={() => setActiveCalc(null)} />;

  const filtered = allowedDb.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) || 
    c.cat.toLowerCase().includes(search.toLowerCase()) ||
    c.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'transparent' }}>
      {/* Fake Wizard Header to make it feel like Step 0 */}
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--border-subtle)', position: 'sticky', top: 0, backgroundColor: 'var(--bg-glass)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', zIndex: 10 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'var(--color-primary-alpha)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Calculator size={22} />
        </div>
        <div style={{ minWidth: 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.2 }}>Assistente de Cálculos</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>O que você deseja calcular?</p>
        </div>
      </div>

      <div style={{ padding: '20px 16px', paddingBottom: 110, flex: 1, width: '100%', boxSizing: 'border-box' }}>
        <div className="glass-panel" style={{ padding: '10px 14px', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <Search size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
          <input 
            type="text" 
            placeholder="Pesquise: Pintura, Piso, Concreto..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ border: 'none', background: 'transparent', outline: 'none', color: 'var(--text-main)', flex: 1, minWidth: 0, fontSize: 15 }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ background: 'var(--bg-elevated)', border: 'none', width: 28, height: 28, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer', flexShrink: 0 }}>
              <X size={16} />
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 310px), 1fr))', gap: 12 }}>
          <AnimatePresence>
            {filtered.map((item, index) => (
              <motion.button 
                key={item.id}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } } }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, delay: index * 0.025 }}
                onClick={() => setActiveCalc(item.id)}
                className="glass-panel spotlight-card"
                style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 16,
                  cursor: 'pointer', textAlign: 'left', width: '100%', boxSizing: 'border-box'
                }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--surface-tile-bg)', border: '1px solid var(--surface-tile-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>{item.title}</h3>
                  <p style={{ fontSize: 12.5, color: 'var(--text-muted)', margin: '2px 0 0 0' }}>{item.desc}</p>
                </div>
                <div style={{ padding: '4px 10px', borderRadius: 999, background: 'var(--surface-tile-bg)', border: '1px solid var(--surface-tile-border)', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', flexShrink: 0, whiteSpace: 'nowrap' }}>
                  {item.cat}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Calculator size={48} color="var(--text-muted)" style={{ opacity: 0.5, marginBottom: 16 }} />
            <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>Nenhum cálculo encontrado para "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
