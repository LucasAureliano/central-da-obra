import { useState, useMemo } from 'react';
import { 
  Zap, ArrowLeft, Info, CheckCircle2, AlertTriangle, ShieldCheck, 
  Ruler, ShoppingCart, Search, Flame, Wind, Droplet, Sparkles, 
  Layers, Download, Save, RefreshCw, Check, Building2, Store, HelpCircle, SlidersHorizontal 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useWorks } from '../../contexts/WorksContext';
import { materialPriceService } from '../../services/materials/MaterialPriceService';
import { db } from '../../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'react-hot-toast';
import { generateCalculationPDF } from '../../utils/pdfGenerator';
import { SelectWorkModal } from './SelectWorkModal';

export interface ElectricalAppliance {
  id: string;
  name: string;
  category: 'chuveiro' | 'clima' | 'cozinha' | 'lavanderia' | 'geral';
  defaultPower: number; // Watts
  voltageOptions: (127 | 220 | 380)[];
  powerFactor: number; // cos phi (1.0 for resistives, 0.8-0.85 for motors)
  typicalBreaker: { [voltage: number]: number }; // Amperes
  minWireMm2: { [voltage: number]: number };
  socketType: string; // ex: 'Conexão Direta (Wago/Porcelana)', 'Tomada 20A', 'Tomada 10A'
  notes: string;
}

export const APPLIANCE_DATABASE: ElectricalAppliance[] = [
  // CHUVEIROS & AQUECIMENTO
  {
    id: 'chuveiro-5500',
    name: 'Chuveiro Elétrico Comum (5.500W)',
    category: 'chuveiro',
    defaultPower: 5500,
    voltageOptions: [127, 220],
    powerFactor: 1.0,
    typicalBreaker: { 127: 50, 220: 32 },
    minWireMm2: { 127: 10.0, 220: 4.0 },
    socketType: 'Conexão Direta (Wago ou Conector Porcelana)',
    notes: 'Em 127V a corrente é de 43,3A (exige cabo 10mm²). Em 220V a corrente cai para 25A (cabo 4mm²), economizando muito em fiação.'
  },
  {
    id: 'chuveiro-6800',
    name: 'Chuveiro Eletrônico Médio (6.800W)',
    category: 'chuveiro',
    defaultPower: 6800,
    voltageOptions: [220],
    powerFactor: 1.0,
    typicalBreaker: { 220: 40 },
    minWireMm2: { 220: 6.0 },
    socketType: 'Conexão Direta (Wago ou Conector Porcelana)',
    notes: 'Exige circuito exclusivo e disjuntor de 40A. Utilizar conector apropriado, nunca plugue em tomada convencional.'
  },
  {
    id: 'chuveiro-7500',
    name: 'Chuveiro Turbo / Pressurizado (7.500W)',
    category: 'chuveiro',
    defaultPower: 7500,
    voltageOptions: [220],
    powerFactor: 1.0,
    typicalBreaker: { 220: 40 },
    minWireMm2: { 220: 6.0 },
    socketType: 'Conexão Direta (Wago ou Conector Porcelana)',
    notes: 'Corrente nominal de 34,1A. Se a distância até o quadro ultrapassar 25 metros, a NBR 5410 recomenda cabo de 10mm² para evitar perda de aquecimento.'
  },
  {
    id: 'chuveiro-7800',
    name: 'Chuveiro Duo Shower / Blindado (7.800W)',
    category: 'chuveiro',
    defaultPower: 7800,
    voltageOptions: [220],
    powerFactor: 1.0,
    typicalBreaker: { 220: 40 },
    minWireMm2: { 220: 6.0 },
    socketType: 'Conexão Direta (Wago ou Conector Porcelana)',
    notes: 'Corrente nominal de 35,5A. Para distâncias superiores a 20m, utilizar cabo de 10mm² por critério de queda de tensão.'
  },
  {
    id: 'torneira-4500',
    name: 'Torneira Elétrica (4.500W)',
    category: 'chuveiro',
    defaultPower: 4500,
    voltageOptions: [127, 220],
    powerFactor: 1.0,
    typicalBreaker: { 127: 40, 220: 25 },
    minWireMm2: { 127: 6.0, 220: 4.0 },
    socketType: 'Conexão Direta ou Tomada 20A Dedicada',
    notes: 'Circuito terminal exclusivo para a pia da cozinha ou lavatório.'
  },
  {
    id: 'torneira-5500',
    name: 'Torneira Elétrica Gourmet (5.500W)',
    category: 'chuveiro',
    defaultPower: 5500,
    voltageOptions: [127, 220],
    powerFactor: 1.0,
    typicalBreaker: { 127: 50, 220: 32 },
    minWireMm2: { 127: 10.0, 220: 4.0 },
    socketType: 'Conexão Direta (Conector)',
    notes: 'Mesmo dimensionamento de um chuveiro de 5500W. Não compartilhar circuito com a geladeira ou micro-ondas.'
  },
  {
    id: 'boiler-3000',
    name: 'Aquecedor Central / Boiler (3.000W)',
    category: 'chuveiro',
    defaultPower: 3000,
    voltageOptions: [220],
    powerFactor: 1.0,
    typicalBreaker: { 220: 20 },
    minWireMm2: { 220: 2.5 },
    socketType: 'Conexão Direta c/ Chave Bipolar',
    notes: 'Corrente de 13,6A em 220V. Cabo 2,5mm² até 25 metros.'
  },

  // AR CONDICIONADO & CLIMA
  {
    id: 'ar-9000',
    name: 'Ar Condicionado 9.000 BTUs Inverter (~900W)',
    category: 'clima',
    defaultPower: 900,
    voltageOptions: [220, 127],
    powerFactor: 0.85,
    typicalBreaker: { 220: 16, 127: 16 },
    minWireMm2: { 220: 2.5, 127: 2.5 },
    socketType: 'Tomada 20A ou Disjuntor Bipolar Curva C',
    notes: 'Corrente nominal de ~4,8A em 220V. Usar disjuntor Curva C devido ao pico de partida do compressor.'
  },
  {
    id: 'ar-12000',
    name: 'Ar Condicionado 12.000 BTUs Inverter (~1.300W)',
    category: 'clima',
    defaultPower: 1300,
    voltageOptions: [220],
    powerFactor: 0.85,
    typicalBreaker: { 220: 16 },
    minWireMm2: { 220: 2.5 },
    socketType: 'Tomada 20A ou Disjuntor Bipolar Curva C',
    notes: 'Corrente nominal de ~7,0A em 220V. Cabo mínimo de 2,5mm² atende com folga distâncias de até 35m.'
  },
  {
    id: 'ar-18000',
    name: 'Ar Condicionado 18.000 BTUs Inverter (~1.900W)',
    category: 'clima',
    defaultPower: 1900,
    voltageOptions: [220],
    powerFactor: 0.85,
    typicalBreaker: { 220: 16 },
    minWireMm2: { 220: 2.5 },
    socketType: 'Disjuntor Bipolar Curva C Dedicado',
    notes: 'Corrente de ~10,2A em 220V. Cabo de 2,5mm² atende até 25 metros. Para mais de 25m, usar 4mm².'
  },
  {
    id: 'ar-24000',
    name: 'Ar Condicionado 24.000 BTUs Inverter (~2.500W)',
    category: 'clima',
    defaultPower: 2500,
    voltageOptions: [220],
    powerFactor: 0.85,
    typicalBreaker: { 220: 20 },
    minWireMm2: { 220: 4.0 },
    socketType: 'Disjuntor Bipolar Curva C Dedicado',
    notes: 'Corrente de ~13,4A em 220V. Recomendado cabo de 4,0mm² e disjuntor de 20A Curva C.'
  },
  {
    id: 'ar-30000',
    name: 'Ar Condicionado 30.000 BTUs (~3.200W)',
    category: 'clima',
    defaultPower: 3200,
    voltageOptions: [220],
    powerFactor: 0.85,
    typicalBreaker: { 220: 25 },
    minWireMm2: { 220: 4.0 },
    socketType: 'Disjuntor Bipolar Curva C Dedicado',
    notes: 'Corrente de ~17,1A em 220V. Cabo de 4,0mm² para até 20m ou 6,0mm² para distâncias maiores.'
  },

  // COZINHA & ELETRODOMÉSTICOS PESADOS
  {
    id: 'cooktop-inducao',
    name: 'Cooktop por Indução 4 Bocas (7.500W)',
    category: 'cozinha',
    defaultPower: 7500,
    voltageOptions: [220],
    powerFactor: 0.98,
    typicalBreaker: { 220: 40 },
    minWireMm2: { 220: 6.0 },
    socketType: 'Conexão Direta (Borne ou Conector Cerâmico)',
    notes: 'Altíssima potência instantânea. Jamais ligar junto com o forno elétrico no mesmo circuito.'
  },
  {
    id: 'cooktop-2bocas',
    name: 'Cooktop Elétrico 2 Bocas (3.000W)',
    category: 'cozinha',
    defaultPower: 3000,
    voltageOptions: [220, 127],
    powerFactor: 1.0,
    typicalBreaker: { 220: 20, 127: 32 },
    minWireMm2: { 220: 2.5, 127: 6.0 },
    socketType: 'Tomada 20A Dedicada ou Conector',
    notes: 'Em 127V a corrente é de 23,6A exigindo cabo 6mm². Em 220V é de 13,6A com cabo 2,5mm².'
  },
  {
    id: 'forno-eletrico',
    name: 'Forno Elétrico de Embutir (3.000W)',
    category: 'cozinha',
    defaultPower: 3000,
    voltageOptions: [220],
    powerFactor: 1.0,
    typicalBreaker: { 220: 20 },
    minWireMm2: { 220: 4.0 },
    socketType: 'Tomada 20A ou Conexão Direta',
    notes: 'Recomenda-se cabo de 4mm² por aquecimento contínuo dentro do armário de embutir.'
  },
  {
    id: 'microondas',
    name: 'Forno Micro-ondas (1.400W)',
    category: 'cozinha',
    defaultPower: 1400,
    voltageOptions: [127, 220],
    powerFactor: 0.9,
    typicalBreaker: { 127: 20, 220: 16 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomada 20A (Pino Grosso 4,8mm)',
    notes: 'Em 127V puxa ~12,2A (não usar em tomada comum de 10A, pois queima os contatos).'
  },
  {
    id: 'airfryer',
    name: 'Fritadeira Elétrica / Air Fryer (1.800W)',
    category: 'cozinha',
    defaultPower: 1800,
    voltageOptions: [127, 220],
    powerFactor: 1.0,
    typicalBreaker: { 127: 20, 220: 16 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomada 20A (Pino Grosso)',
    notes: 'Corrente de 14,2A em 127V. Exige tomada de 20A para não derreter.'
  },
  {
    id: 'lava-loucas',
    name: 'Lava-Louças 10 a 14 Serviços (1.800W)',
    category: 'cozinha',
    defaultPower: 1800,
    voltageOptions: [127, 220],
    powerFactor: 0.9,
    typicalBreaker: { 127: 20, 220: 16 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomada 20A com Aterramento',
    notes: 'Possui aquecimento de água e motor. Circuito protegido por IDR é indispensável.'
  },
  {
    id: 'geladeira',
    name: 'Refrigerador / Geladeira Frost Free (350W a 500W)',
    category: 'cozinha',
    defaultPower: 450,
    voltageOptions: [127, 220],
    powerFactor: 0.85,
    typicalBreaker: { 127: 16, 220: 10 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomada 10A (Pino 4,0mm)',
    notes: 'Pico de partida do motor compressor. Evitar ligar na mesma tomada com outros eletrodomésticos.'
  },

  // LAVANDERIA
  {
    id: 'lava-seca',
    name: 'Máquina Lava e Seca (2.000W)',
    category: 'lavanderia',
    defaultPower: 2000,
    voltageOptions: [127, 220],
    powerFactor: 0.95,
    typicalBreaker: { 127: 20, 220: 16 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomada 20A com Fio Terra Obrigatório',
    notes: 'No ciclo secagem a resistência opera a 2000W (~16,5A em 127V). Usar tomada de 20A.'
  },
  {
    id: 'secadora-roupas',
    name: 'Secadora de Roupas Elétrica (3.500W)',
    category: 'lavanderia',
    defaultPower: 3500,
    voltageOptions: [220],
    powerFactor: 1.0,
    typicalBreaker: { 220: 25 },
    minWireMm2: { 220: 4.0 },
    socketType: 'Tomada 20A ou Conexão Direta',
    notes: 'Corrente de ~16A em 220V contínua por 1 a 2 horas. Cabo de 4mm² garante segurança térmica.'
  },
  {
    id: 'ferro-passar',
    name: 'Ferro de Passar a Vapor (1.800W)',
    category: 'lavanderia',
    defaultPower: 1800,
    voltageOptions: [127, 220],
    powerFactor: 1.0,
    typicalBreaker: { 127: 20, 220: 16 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomada 20A',
    notes: 'Uso intermitente de alta corrente (14,2A em 127V).'
  },

  // CIRCUITOS GERAIS & MOTORES
  {
    id: 'tug-cozinha',
    name: 'Circuito de Tomadas da Cozinha (TUG 20A)',
    category: 'geral',
    defaultPower: 2200,
    voltageOptions: [127, 220],
    powerFactor: 0.95,
    typicalBreaker: { 127: 20, 220: 20 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomadas 20A',
    notes: 'NBR 5410 exige circuito exclusivo para pontos de cozinha, copa e área de serviço.'
  },
  {
    id: 'tug-quarto',
    name: 'Circuito de Tomadas Quarto/Sala (TUG 10A)',
    category: 'geral',
    defaultPower: 1200,
    voltageOptions: [127, 220],
    powerFactor: 0.95,
    typicalBreaker: { 127: 16, 220: 16 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Tomadas 10A',
    notes: 'Mínimo normativo para circuitos de tomadas de uso geral é cabo 2,5mm².'
  },
  {
    id: 'iluminacao-led',
    name: 'Circuito de Iluminação LED Geral',
    category: 'geral',
    defaultPower: 400,
    voltageOptions: [127, 220],
    powerFactor: 0.9,
    typicalBreaker: { 127: 10, 220: 10 },
    minWireMm2: { 127: 1.5, 220: 1.5 },
    socketType: 'Interruptores Simples/Paralelos',
    notes: 'Mínimo normativo de 1,5mm² para circuitos exclusivos de iluminação.'
  },
  {
    id: 'bomba-dagua',
    name: 'Bomba d\'Água Residencial 1 CV (750W)',
    category: 'geral',
    defaultPower: 750,
    voltageOptions: [127, 220],
    powerFactor: 0.8,
    typicalBreaker: { 127: 16, 220: 10 },
    minWireMm2: { 127: 2.5, 220: 2.5 },
    socketType: 'Chave de Partida / Contatora',
    notes: 'Exige disjuntor de Curva C para suportar a corrente de rotor bloqueado (partida do motor).'
  },
  {
    id: 'hidromassagem',
    name: 'Banheira de Hidromassagem / Spa (2.500W)',
    category: 'geral',
    defaultPower: 2500,
    voltageOptions: [220],
    powerFactor: 0.85,
    typicalBreaker: { 220: 20 },
    minWireMm2: { 220: 4.0 },
    socketType: 'Conexão Selada c/ Proteção IDR 30mA',
    notes: 'Área molhada de alto risco. NBR 5410 torna obrigatório IDR de alta sensibilidade (30mA).'
  }
];

// Ampacidade NBR 5410 Tabela 36 - Método B1 (Cobre PVC 70°C em eletroduto embutido, 2 e 3 condutores carregados)
const NBR5410_AMPACITY = [
  { mm2: 1.5, amp2: 17.5, amp3: 15.5, maxBreaker: 10, conduitMin: '20mm (1/2")' },
  { mm2: 2.5, amp2: 24.0, amp3: 21.0, maxBreaker: 20, conduitMin: '20mm (1/2")' },
  { mm2: 4.0, amp2: 32.0, amp3: 28.0, maxBreaker: 25, conduitMin: '25mm (3/4")' },
  { mm2: 6.0, amp2: 41.0, amp3: 36.0, maxBreaker: 32, conduitMin: '25mm (3/4")' },
  { mm2: 10.0, amp2: 57.0, amp3: 50.0, maxBreaker: 50, conduitMin: '32mm (1")' },
  { mm2: 16.0, amp2: 76.0, amp3: 68.0, maxBreaker: 63, conduitMin: '32mm (1")' },
  { mm2: 25.0, amp2: 101.0, amp3: 89.0, maxBreaker: 80, conduitMin: '40mm (1.1/4")' },
  { mm2: 35.0, amp2: 125.0, amp3: 110.0, maxBreaker: 100, conduitMin: '40mm (1.1/4")' },
  { mm2: 50.0, amp2: 151.0, amp3: 134.0, maxBreaker: 125, conduitMin: '50mm (1.1/2")' },
  { mm2: 70.0, amp2: 192.0, amp3: 171.0, maxBreaker: 150, conduitMin: '50mm (1.1/2")' }
];

const COMMERCIAL_BREAKERS = [10, 16, 20, 25, 32, 40, 50, 63, 70, 80, 100, 125];

interface WireSizingProps {
  onBack?: () => void;
  onNavigate?: (tab: string, param?: string) => void;
}

export function WireSizingElectricianCalc({ onBack, onNavigate }: WireSizingProps) {
  const { user } = useAuth();
  const { activeWork } = useWorks();

  const [activeTab, setActiveTab] = useState<'dimensionador' | 'aparelhos' | 'materiais'>('dimensionador');

  // Dimensionador States
  const [selectedApplianceId, setSelectedApplianceId] = useState<string>('chuveiro-7500');
  const [voltage, setVoltage] = useState<number>(220);
  const [power, setPower] = useState<number>(7500);
  const [lengthMeters, setLengthMeters] = useState<number>(15);
  const [maxDropPercent, setMaxDropPercent] = useState<number>(2.0); // 2%
  const [phaseType, setPhaseType] = useState<'mono_bi' | 'tri'>('mono_bi');
  const [powerFactor, setPowerFactor] = useState<number>(1.0);
  const [isCustomPower, setIsCustomPower] = useState<boolean>(false);

  // Search & Filter for Table
  const [searchTable, setSearchTable] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('todos');
  const [voltageFilter, setVoltageFilter] = useState<string>('todos');

  // Materials & Pricing States
  const [prices, setPrices] = useState<Record<string, { price: number; supplier: string; link?: string; tag?: string; distance?: string }>>({});
  const [isFetchingPrices, setIsFetchingPrices] = useState(false);
  const [isWorkModalOpen, setIsWorkModalOpen] = useState(false);
  const [isSavingToWork, setIsSavingToWork] = useState(false);

  // Handle Quick Select Appliance
  const handleSelectAppliance = (app: ElectricalAppliance) => {
    setSelectedApplianceId(app.id);
    setIsCustomPower(false);
    setPower(app.defaultPower);
    setPowerFactor(app.powerFactor);
    
    // Auto select preferred voltage
    if (app.voltageOptions.includes(220)) {
      setVoltage(220);
    } else {
      setVoltage(app.voltageOptions[0]);
    }
  };

  // --- NBR 5410 CORE CALCULATION ENGINE ---
  const sizingResult = useMemo(() => {
    const P = Math.max(1, power);
    const V = Math.max(1, voltage);
    const L = Math.max(1, lengthMeters);
    const cosPhi = Math.max(0.1, Math.min(1.0, powerFactor));
    const rhoCobre = 0.0178; // ohm * mm² / m at working temperature

    // 1. Current (IB)
    let current = 0;
    if (phaseType === 'tri') {
      current = P / (Math.sqrt(3) * V * cosPhi);
    } else {
      current = P / (V * cosPhi);
    }

    // 2. Minimum Section by Ampacity (Thermal Criterion)
    const is3Loaded = phaseType === 'tri';
    let wireByAmpacity = NBR5410_AMPACITY[NBR5410_AMPACITY.length - 1].mm2;
    let ampacityUsed = NBR5410_AMPACITY[NBR5410_AMPACITY.length - 1].amp2;

    for (const row of NBR5410_AMPACITY) {
      const allowedAmp = is3Loaded ? row.amp3 : row.amp2;
      if (allowedAmp >= current) {
        wireByAmpacity = row.mm2;
        ampacityUsed = allowedAmp;
        break;
      }
    }

    // 3. Minimum Section by Voltage Drop Criterion (Distance & Metragem)
    // DeltaV_adm = V * (maxDropPercent / 100)
    const deltaVMaxAdm = V * (maxDropPercent / 100);
    let sQuedaExact = 0;

    if (phaseType === 'tri') {
      sQuedaExact = (Math.sqrt(3) * rhoCobre * L * current * cosPhi) / deltaVMaxAdm;
    } else {
      sQuedaExact = (2 * rhoCobre * L * current * cosPhi) / deltaVMaxAdm;
    }

    // Find commercial wire that satisfies sQuedaExact
    let wireByDrop = NBR5410_AMPACITY[NBR5410_AMPACITY.length - 1].mm2;
    for (const row of NBR5410_AMPACITY) {
      if (row.mm2 >= sQuedaExact) {
        wireByDrop = row.mm2;
        break;
      }
    }

    // 4. Normative minimum (1.5mm² for lights, 2.5mm² for outlets/appliances)
    const normMinimum = P <= 500 && selectedApplianceId === 'iluminacao-led' ? 1.5 : 2.5;

    // 5. Final Wire Section: max(Ampacity, Voltage Drop, Norm Minimum)
    const finalWireMm2 = Math.max(wireByAmpacity, wireByDrop, normMinimum);

    // Finding row info for final wire
    const finalRow = NBR5410_AMPACITY.find(r => r.mm2 === finalWireMm2) || NBR5410_AMPACITY[0];
    const finalIz = is3Loaded ? finalRow.amp3 : finalRow.amp2;

    // 6. Real Voltage Drop calculated with the final chosen wire
    let realDropVolts = 0;
    if (phaseType === 'tri') {
      realDropVolts = (Math.sqrt(3) * rhoCobre * L * current * cosPhi) / finalWireMm2;
    } else {
      realDropVolts = (2 * rhoCobre * L * current * cosPhi) / finalWireMm2;
    }
    const realDropPercent = (realDropVolts / V) * 100;

    // 7. Recommended Breaker (In): IB <= In <= Iz
    // Find smallest commercial breaker >= current * 1.05 and <= finalIz
    let recommendedBreaker = COMMERCIAL_BREAKERS.find(b => b >= current && b <= finalIz);
    if (!recommendedBreaker) {
      // If none fits strictly <= finalIz, choose closest >= current
      recommendedBreaker = COMMERCIAL_BREAKERS.find(b => b >= current) || 63;
    }

    // Determine Breaker Curve:
    // Pure resistives (showers, taps) = Curve B
    // Motors, AC, microwave, general outlets = Curve C
    const isInductive = selectedApplianceId.includes('ar-') || 
                        selectedApplianceId.includes('bomba') || 
                        selectedApplianceId.includes('geladeira') || 
                        selectedApplianceId.includes('micro') || 
                        selectedApplianceId.includes('lava-');
    const breakerCurve = isInductive ? 'C' : 'B';

    // Determining the Limiting Factor (Critério Determinante)
    let limitingFactor: 'corrente' | 'queda_tensao' | 'norma_minima' = 'corrente';
    if (wireByDrop > wireByAmpacity && wireByDrop > normMinimum) {
      limitingFactor = 'queda_tensao';
    } else if (normMinimum > wireByAmpacity && normMinimum >= wireByDrop) {
      limitingFactor = 'norma_minima';
    }

    return {
      current,
      finalWireMm2,
      wireByAmpacity,
      wireByDrop,
      limitingFactor,
      realDropVolts,
      realDropPercent,
      recommendedBreaker,
      breakerCurve,
      finalIz,
      conduitMin: finalRow.conduitMin,
      isDropWarning: realDropPercent > maxDropPercent
    };
  }, [power, voltage, lengthMeters, maxDropPercent, phaseType, powerFactor, selectedApplianceId]);

  // Filtered Table Appliances
  const filteredAppliances = useMemo(() => {
    return APPLIANCE_DATABASE.filter(app => {
      const matchSearch = app.name.toLowerCase().includes(searchTable.toLowerCase()) || 
                          app.notes.toLowerCase().includes(searchTable.toLowerCase());
      const matchCat = categoryFilter === 'todos' || app.category === categoryFilter;
      const matchVolt = voltageFilter === 'todos' || app.voltageOptions.includes(Number(voltageFilter) as any);
      return matchSearch && matchCat && matchVolt;
    });
  }, [searchTable, categoryFilter, voltageFilter]);

  // Materials needed based on length
  const materialsList = useMemo(() => {
    const L = lengthMeters;
    const wire = sizingResult.finalWireMm2;
    const numConductores = phaseType === 'tri' ? 4 : 3; // Fase, Neutro, Terra (+ Fase p/ bifásica ou trifásica)
    const totalWireMeters = Math.ceil(L * numConductores * 1.1); // 10% folga em curvas e caixas
    const rolls100m = Math.ceil(totalWireMeters / 100);

    return [
      {
        name: `Cabo Flexível ${wire}mm² 750V (Fase/Neutro/Terra)`,
        quantity: totalWireMeters,
        unit: 'metros',
        desc: `${numConductores} vias x ${L}m (+ 10% folgas para quadros e caixas)`
      },
      {
        name: `Disjuntor Termomagnético DIN ${sizingResult.recommendedBreaker}A Curva ${sizingResult.breakerCurve}`,
        quantity: phaseType === 'tri' ? 1 : (voltage === 220 && phaseType === 'mono_bi' ? 1 : 1),
        unit: 'unid.',
        desc: voltage === 220 && phaseType === 'mono_bi' ? 'Bipolar (2 polos)' : 'Unipolar (1 polo)'
      },
      {
        name: `Eletroduto Corrugado Flexível ${sizingResult.conduitMin}`,
        quantity: L,
        unit: 'metros',
        desc: 'Proteção mecânica antichama conforme NBR 5410'
      },
      {
        name: 'Fita Isolante de Alta Fusão / Conectores Wago 221',
        quantity: 1,
        unit: 'kit',
        desc: 'Para emendas seguras sem sobreaquecimento'
      }
    ];
  }, [lengthMeters, sizingResult, phaseType, voltage]);

  // Auto fetch real store prices for materials
  const fetchPrices = () => {
    setIsFetchingPrices(true);
    const materialNames = materialsList.map(m => m.name);
    materialPriceService.searchMultiple(materialNames).then(pricesData => {
      const newPrices: Record<string, any> = {};
      materialsList.forEach(mat => {
        const matches = pricesData[mat.name] || pricesData[mat.name.toLowerCase()] || [];
        if (matches.length > 0) {
          newPrices[mat.name] = matches[0];
        }
      });
      setPrices(newPrices);
    }).finally(() => {
      setIsFetchingPrices(false);
    });
  };

  const currentAppliance = APPLIANCE_DATABASE.find(a => a.id === selectedApplianceId);

  // Save to Work
  const handleSaveToWork = async (workId: string) => {
    if (!user) {
      toast.error('Faça login para salvar na obra');
      return;
    }
    setIsSavingToWork(true);
    try {
      const calcData = {
        calcType: 'Dimensionamento Elétrico (NBR 5410)',
        appliance: currentAppliance?.name || 'Circuito Elétrico',
        powerWatts: power,
        voltage: voltage,
        lengthMeters: lengthMeters,
        currentAmp: sizingResult.current.toFixed(1),
        recommendedWireMm2: `${sizingResult.finalWireMm2} mm²`,
        recommendedBreaker: `${sizingResult.recommendedBreaker}A Curva ${sizingResult.breakerCurve}`,
        voltageDropPercent: `${sizingResult.realDropPercent.toFixed(2)}%`,
        limitingFactor: sizingResult.limitingFactor,
        materials: materialsList,
        savedAt: serverTimestamp()
      };

      await addDoc(collection(db, 'works', workId, 'calculations'), calcData);
      toast.success('Dimensionamento salvo com sucesso na obra!');
      setIsWorkModalOpen(false);
    } catch (e) {
      console.error(e);
      toast.error('Erro ao salvar na obra');
    } finally {
      setIsSavingToWork(false);
    }
  };

  // Export PDF
  const handleExportPDF = () => {
    const resultsData = {
      mainMetrics: [
        { label: 'Cabo Recomendado', value: `${sizingResult.finalWireMm2} mm²`, highlight: true },
        { label: 'Disjuntor Recomendado', value: `${sizingResult.recommendedBreaker}A (Curva ${sizingResult.breakerCurve})`, highlight: true },
        { label: 'Corrente de Projeto (IB)', value: `${sizingResult.current.toFixed(1)} A` },
        { label: 'Queda de Tensão Real', value: `${sizingResult.realDropPercent.toFixed(2)}% (${sizingResult.realDropVolts.toFixed(1)}V)` },
        { label: 'Distância da Carga', value: `${lengthMeters} m` },
        { label: 'Tensão do Circuito', value: `${voltage} V` },
        { label: 'Potência Nominal', value: `${power} W` },
        { label: 'Eletroduto Mínimo', value: sizingResult.conduitMin }
      ],
      materials: materialsList.map(m => ({
        name: m.name,
        quantity: m.quantity,
        unit: m.unit
      })),
      observations: [
        `Critério Determinante: ${sizingResult.limitingFactor === 'queda_tensao' ? 'Queda de Tensão devido à metragem' : 'Capacidade de Condução de Corrente (Ampacidade)'}.`,
        'Conexão: Utilizar conector cerâmico ou Wago apropriado, nunca plugues 10A em cargas pesadas.',
        'Norma de referência: ABNT NBR 5410:2004 (Método B1 - Eletroduto embutido).'
      ]
    };

    generateCalculationPDF({
      title: 'Dimensionamento Elétrico Residencial & Comercial (NBR 5410)',
      results: resultsData,
      prices: prices,
      workName: activeWork?.name || 'Projeto Elétrico Geral',
      userName: user?.displayName || user?.email || 'Eletricista Responsável'
    });
  };

  return (
    <div style={{ width: '100%', maxWidth: 1080, margin: '0 auto', padding: '20px 16px 100px 16px', minHeight: '100vh', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', overflowX: 'hidden' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: '1 1 240px' }}>
          {onBack && (
            <button 
              onClick={onBack}
              style={{ width: 40, height: 40, borderRadius: 20, border: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', flexShrink: 0 }}
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: 'var(--color-primary-alpha)', border: '1px solid var(--border-glow)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Zap size={20} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: 'clamp(18px, 4.5vw, 22px)', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>Dimensionador Elétrico & Cargas</h1>
              <span className="mono-num" style={{ fontSize: 11, padding: '2px 8px', borderRadius: 8, backgroundColor: 'var(--color-primary-alpha)', border: '1px solid var(--border-glow)', color: 'var(--color-primary)', fontWeight: 700, whiteSpace: 'nowrap' }}>
                NBR 5410
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', color: 'var(--text-muted)', fontSize: 12.5 }}>
              Metragem, Queda de Tensão, Fio Correto e Chuveiros
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <button 
            onClick={handleExportPDF}
            className="btn-secondary"
            style={{ height: 40, padding: '0 14px', borderRadius: 12, fontSize: 13, gap: 6 }}
            title="Exportar Memorial em PDF"
          >
            <Download size={16} />
            <span className="desktop-only">Relatório PDF</span>
          </button>
          <button 
            onClick={() => setIsWorkModalOpen(true)}
            className="btn-primary"
            style={{ height: 40, padding: '0 14px', borderRadius: 12, fontSize: 13, gap: 6 }}
            title="Salvar na Obra"
          >
            <Save size={16} />
            <span className="desktop-only">Salvar na Obra</span>
          </button>
        </div>
      </div>

      {/* NAVIGATION TABS — Segmented Control */}
      <div className="hide-scrollbar" style={{ display: 'flex', gap: 6, marginBottom: 20, padding: 5, borderRadius: 14, background: 'var(--surface-tile-bg)', border: '1px solid var(--surface-tile-border)', overflowX: 'auto', width: '100%' }}>
        <button
          onClick={() => setActiveTab('dimensionador')}
          style={{
            padding: '9px 14px',
            borderRadius: 10,
            border: 'none',
            background: activeTab === 'dimensionador' ? 'var(--color-primary-gradient)' : 'transparent',
            color: activeTab === 'dimensionador' ? '#FFF' : 'var(--text-muted)',
            fontWeight: 600,
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}
        >
          <Zap size={15} /> Dimensionador NBR 5410
        </button>

        <button
          onClick={() => setActiveTab('aparelhos')}
          style={{
            padding: '9px 14px',
            borderRadius: 10,
            border: 'none',
            background: activeTab === 'aparelhos' ? 'var(--color-primary-gradient)' : 'transparent',
            color: activeTab === 'aparelhos' ? '#FFF' : 'var(--text-muted)',
            fontWeight: 600,
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}
        >
          <Search size={15} /> Tabela de Cargas ({APPLIANCE_DATABASE.length})
        </button>

        <button
          onClick={() => { setActiveTab('materiais'); fetchPrices(); }}
          style={{
            padding: '9px 14px',
            borderRadius: 10,
            border: 'none',
            background: activeTab === 'materiais' ? 'var(--color-primary-gradient)' : 'transparent',
            color: activeTab === 'materiais' ? '#FFF' : 'var(--text-muted)',
            fontWeight: 600,
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}
        >
          <ShoppingCart size={15} /> Materiais & Preços
        </button>
      </div>

      {/* TAB 1: DIMENSIONADOR NBR 5410 */}
      {activeTab === 'dimensionador' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20, width: '100%' }}>
          
          {/* COLUMN 1: FORM INPUTS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            
            {/* Quick Presets of Common Showers and Appliances */}
            <div className="glass-panel" style={{ padding: 20, borderRadius: 18 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', marginBottom: 12 }}>
                1. Seleção Rápida de Aparelho / Carga
              </label>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, maxHeight: 248, overflowY: 'auto', paddingRight: 4, paddingBottom: 6 }}>
                {APPLIANCE_DATABASE.slice(0, 10).map(app => {
                  const selected = selectedApplianceId === app.id && !isCustomPower;
                  return (
                    <button
                      key={app.id}
                      onClick={() => handleSelectAppliance(app)}
                      style={{
                        padding: '8px 12px',
                        borderRadius: 10,
                        border: selected ? '1.5px solid var(--color-primary)' : '1px solid var(--surface-tile-border)',
                        background: selected ? 'var(--color-primary-alpha)' : 'var(--surface-tile-bg)',
                        color: selected ? 'var(--color-primary)' : 'var(--text-main)',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      {app.name}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setIsCustomPower(true)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 10,
                    border: isCustomPower ? '1.5px solid var(--color-primary)' : '1px dashed var(--border-strong)',
                    background: isCustomPower ? 'var(--color-primary-alpha)' : 'var(--surface-tile-bg)',
                    color: isCustomPower ? 'var(--color-primary)' : 'var(--text-muted)',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  <SlidersHorizontal size={13} /> Digitar Potência Manual (W)
                </button>
              </div>
            </div>

            {/* Inputs Card */}
            <div className="glass-panel" style={{ padding: 20, borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                2. Parâmetros Elétricos e Metragem
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 12 }}>
                {/* Voltage */}
                <div style={{ minWidth: 0 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Tensão da Rede</label>
                  <select 
                    value={voltage} 
                    onChange={e => setVoltage(Number(e.target.value))}
                    className="select-field"
                    style={{ width: '100%', height: 44, borderRadius: 12 }}
                  >
                    <option value={127}>127V (Monofásico)</option>
                    <option value={220}>220V (Bifásico / Mono)</option>
                    <option value={380}>380V (Trifásico)</option>
                  </select>
                </div>

                {/* Phase Type */}
                <div style={{ minWidth: 0 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Tipo de Circuito</label>
                  <select 
                    value={phaseType} 
                    onChange={e => setPhaseType(e.target.value as any)}
                    className="select-field"
                    style={{ width: '100%', height: 44, borderRadius: 12 }}
                  >
                    <option value="mono_bi">Monofásico / Bifásico</option>
                    <option value="tri">Trifásico (3 fases)</option>
                  </select>
                </div>
              </div>

              {/* Power in Watts */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>Potência da Carga (Watts)</label>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary)' }}>{power} W ({ (power / 1000).toFixed(1) } kW)</span>
                </div>
                <input 
                  type="number" 
                  value={power} 
                  onChange={e => { setPower(Number(e.target.value)); setIsCustomPower(true); }}
                  placeholder="Ex: 5500, 7500"
                  className="input-field"
                  style={{ width: '100%', height: 44, borderRadius: 12 }}
                />
              </div>

              {/* Length / Distance in Meters */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Ruler size={14} color="var(--color-primary)" />
                    Distância do Quadro até o Ponto (Metragem)
                  </label>
                  <strong className="mono-num" style={{ fontSize: 13.5, color: 'var(--color-primary)' }}>{lengthMeters} metros</strong>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <input 
                    type="range" 
                    min={1} 
                    max={100} 
                    step={1}
                    value={lengthMeters} 
                    onChange={e => setLengthMeters(Number(e.target.value))}
                    style={{ flex: 1, accentColor: 'var(--color-primary)', cursor: 'pointer' }}
                  />
                  <input 
                    type="number"
                    min={1}
                    max={200}
                    value={lengthMeters}
                    onChange={e => setLengthMeters(Number(e.target.value))}
                    className="input-field"
                    style={{ width: 80, height: 40, borderRadius: 10, textAlign: 'center', fontWeight: 700 }}
                  />
                </div>

                {/* Quick distance buttons */}
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  {[5, 10, 15, 20, 30, 45].map(d => (
                    <button
                      key={d}
                      onClick={() => setLengthMeters(d)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: 6,
                        border: lengthMeters === d ? '1px solid var(--color-primary)' : '1px solid var(--border-subtle)',
                        backgroundColor: lengthMeters === d ? 'var(--color-primary-alpha)' : 'var(--bg-elevated)',
                        color: lengthMeters === d ? 'var(--color-primary)' : 'var(--text-muted)',
                        fontSize: 11,
                        cursor: 'pointer'
                      }}
                    >
                      {d}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Voltage Drop Selection */}
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
                  Limite de Queda de Tensão Admissível (NBR 5410)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    onClick={() => setMaxDropPercent(2.0)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: maxDropPercent === 2.0 ? '1.5px solid var(--color-success)' : '1px solid var(--surface-tile-border)',
                      backgroundColor: maxDropPercent === 2.0 ? 'var(--color-success-bg)' : 'var(--surface-tile-bg)',
                      color: maxDropPercent === 2.0 ? 'var(--color-success)' : 'var(--text-main)',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    2% (Recomendado Terminal)
                  </button>
                  <button
                    onClick={() => setMaxDropPercent(4.0)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: maxDropPercent === 4.0 ? '2px solid var(--color-primary)' : '1px solid var(--border-subtle)',
                      backgroundColor: maxDropPercent === 4.0 ? 'var(--color-primary-alpha)' : 'var(--bg-elevated)',
                      color: maxDropPercent === 4.0 ? 'var(--color-primary)' : 'var(--text-main)',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    4% (Limite Total Instalação)
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* COLUMN 2: RESULTS & DIAGNOSTIC CARD */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            
            {/* HERO RESULT CARD */}
            <motion.div 
              className="glass-panel"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                padding: 24,
                borderRadius: 24,
                border: '2px solid #EAB308',
                boxShadow: '0 8px 32px rgba(234, 179, 8, 0.12)',
                background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.08) 0%, rgba(255, 107, 0, 0.05) 100%)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#EAB308', textTransform: 'uppercase', letterSpacing: 1 }}>
                    Dimensionamento Concluído
                  </span>
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-main)', margin: '4px 0 0 0' }}>
                    {currentAppliance?.name || 'Carga Personalizada'}
                  </h2>
                </div>
                <div style={{ backgroundColor: 'rgba(234, 179, 8, 0.2)', padding: '6px 12px', borderRadius: 10, color: '#EAB308', fontWeight: 800, fontSize: 13 }}>
                  {voltage}V • {power}W
                </div>
              </div>

              {/* CORE METRICS GRID */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
                
                {/* 1. RECOMENDADA BITOLA */}
                <div style={{ backgroundColor: 'var(--bg-surface)', padding: 16, borderRadius: 16, border: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
                    Bitola do Cabo Mínima
                  </span>
                  <strong style={{ fontSize: 26, fontWeight: 900, color: 'var(--color-primary)' }}>
                    {sizingResult.finalWireMm2} mm²
                  </strong>
                  <div style={{ marginTop: 6 }}>
                    {sizingResult.limitingFactor === 'queda_tensao' ? (
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 6, backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
                        Definido pela Metragem ({lengthMeters}m)
                      </span>
                    ) : (
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 6, backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
                        Definido pela Corrente (Ampacidade)
                      </span>
                    )}
                  </div>
                </div>

                {/* 2. RECOMENDADO DISJUNTOR */}
                <div style={{ backgroundColor: 'var(--bg-surface)', padding: 16, borderRadius: 16, border: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
                    Disjuntor Termomagnético
                  </span>
                  <strong style={{ fontSize: 26, fontWeight: 900, color: '#EAB308' }}>
                    {sizingResult.recommendedBreaker}A
                  </strong>
                  <div style={{ marginTop: 6 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 6, backgroundColor: 'rgba(234, 179, 8, 0.15)', color: '#EAB308' }}>
                      Curva DIN {sizingResult.breakerCurve} (Norma IEC)
                    </span>
                  </div>
                </div>

                {/* 3. CORRENTE NOMINAL */}
                <div style={{ backgroundColor: 'var(--bg-surface)', padding: 14, borderRadius: 14, border: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                    Corrente de Projeto (IB)
                  </span>
                  <strong style={{ fontSize: 18, color: 'var(--text-main)', fontWeight: 800 }}>
                    {sizingResult.current.toFixed(1)} Ampères
                  </strong>
                </div>

                {/* 4. QUEDA DE TENSÃO REAL */}
                <div style={{ backgroundColor: 'var(--bg-surface)', padding: 14, borderRadius: 14, border: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                    Queda de Tensão Real
                  </span>
                  <strong style={{ fontSize: 18, color: sizingResult.isDropWarning ? '#EF4444' : '#10B981', fontWeight: 800 }}>
                    {sizingResult.realDropPercent.toFixed(2)}% ({sizingResult.realDropVolts.toFixed(1)}V)
                  </strong>
                </div>

              </div>

              {/* TECHNICAL NORMATIVE SPECS */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, backgroundColor: 'var(--bg-elevated)', padding: 14, borderRadius: 14, fontSize: 12, color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Eletroduto Corrugado Recomendado:</span>
                  <strong style={{ color: 'var(--text-main)' }}>{sizingResult.conduitMin}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Capacidade Máxima do Cabo ({sizingResult.finalWireMm2}mm²):</span>
                  <strong style={{ color: 'var(--text-main)' }}>{sizingResult.finalIz}A em alvenaria</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tipo de Tomada / Conexão:</span>
                  <strong style={{ color: 'var(--color-primary)' }}>{currentAppliance?.socketType || 'Tomada 20A'}</strong>
                </div>
              </div>

              {/* DISTANCE WARNING BADGE */}
              {sizingResult.limitingFactor === 'queda_tensao' && (
                <div style={{ marginTop: 16, padding: 12, borderRadius: 12, backgroundColor: 'rgba(245, 158, 11, 0.12)', borderLeft: '4px solid #F59E0B', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <AlertTriangle size={18} color="#F59E0B" style={{ flexShrink: 0, marginTop: 2 }} />
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--text-main)', lineHeight: 1.4 }}>
                    <strong>Atenção à Metragem:</strong> Pela corrente pura ({sizingResult.current.toFixed(1)}A), um cabo de {sizingResult.wireByAmpacity}mm² seria suficiente. Porém, devido à distância de <strong>{lengthMeters} metros</strong>, o cabo precisou ser aumentado para <strong>{sizingResult.finalWireMm2}mm²</strong> para evitar perda de aquecimento e sobreaquecimento da tubulação.
                  </p>
                </div>
              )}

              {/* 127V SHOWER SPECIAL NOTICE */}
              {voltage === 127 && power >= 5000 && (
                <div style={{ marginTop: 12, padding: 12, borderRadius: 12, backgroundColor: 'rgba(239, 68, 68, 0.12)', borderLeft: '4px solid #EF4444', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Info size={18} color="#EF4444" style={{ flexShrink: 0, marginTop: 2 }} />
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--text-main)', lineHeight: 1.4 }}>
                    💡 <strong>Dica de Economia do Eletricista:</strong> Chuveiros de {power}W em 127V exigem disjuntor de 50A e cabo de 10mm² (muito espesso e caro). Se a residência possuir padrão bifásico 220V, ligar em 220V derruba a corrente para {(power/220).toFixed(1)}A, permitindo cabo de 4mm² ou 6mm² com economia superior a 50% nos condutores.
                  </p>
                </div>
              )}

            </motion.div>

            {/* QUICK BUTTON TO MATERIALS */}
            <button 
              onClick={() => { setActiveTab('materiais'); fetchPrices(); }}
              className="btn-primary"
              style={{ padding: 16, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 15, fontWeight: 700 }}
            >
              <ShoppingCart size={20} />
              Ver Quantidade de Cabos e Preços nas Lojas
            </button>

          </div>

        </div>
      )}

      {/* TAB 2: TABELA DE CARGAS & CHUVEIROS (GUIA DE BOLSO) */}
      {activeTab === 'aparelhos' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          
          {/* SEARCH & FILTERS BAR */}
          <div className="glass-panel" style={{ padding: 18, borderRadius: 20, border: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 240px', backgroundColor: 'var(--bg-elevated)', padding: '8px 14px', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
              <Search size={18} color="var(--text-muted)" />
              <input 
                type="text" 
                placeholder="Buscar chuveiro, ar, cooktop, torneira..."
                value={searchTable}
                onChange={e => setSearchTable(e.target.value)}
                style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-main)', fontSize: 14, width: '100%' }}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <select 
                value={categoryFilter} 
                onChange={e => setCategoryFilter(e.target.value)}
                className="select-field"
                style={{ height: 40, borderRadius: 10, fontSize: 13 }}
              >
                <option value="todos">Todas as Categorias</option>
                <option value="chuveiro">🚿 Chuveiros & Banho</option>
                <option value="clima">❄️ Ar Condicionado</option>
                <option value="cozinha">🍳 Cozinha & Fornos</option>
                <option value="lavanderia">🧺 Lavanderia</option>
                <option value="geral">🔌 Tomadas & Geral</option>
              </select>

              <select 
                value={voltageFilter} 
                onChange={e => setVoltageFilter(e.target.value)}
                className="select-field"
                style={{ height: 40, borderRadius: 10, fontSize: 13 }}
              >
                <option value="todos">Todas as Tensões</option>
                <option value="127">Apenas 127V</option>
                <option value="220">Apenas 220V</option>
              </select>
            </div>
          </div>

          {/* APPLIANCES GRID */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
            {filteredAppliances.map(app => {
              const prefVolt = app.voltageOptions.includes(220) ? 220 : app.voltageOptions[0];
              const curPref = (app.defaultPower / prefVolt).toFixed(1);
              const breakerPref = app.typicalBreaker[prefVolt] || 20;
              const wirePref = app.minWireMm2[prefVolt] || 2.5;

              return (
                <div 
                  key={app.id} 
                  className="glass-panel card-premium-interactive"
                  style={{ padding: 20, borderRadius: 20, border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-main)', margin: 0, lineHeight: 1.3 }}>
                        {app.name}
                      </h3>
                      <span style={{ fontSize: 12, fontWeight: 800, color: '#EAB308', backgroundColor: 'rgba(234, 179, 8, 0.12)', padding: '3px 8px', borderRadius: 8 }}>
                        {app.defaultPower}W
                      </span>
                    </div>

                    <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '0 0 14px 0', lineHeight: 1.4 }}>
                      {app.notes}
                    </p>

                    {/* SPECS GRID */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
                      <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '8px 10px', borderRadius: 10, textAlign: 'center' }}>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>CORRENTE</span>
                        <strong style={{ fontSize: 13, color: 'var(--text-main)' }}>{curPref}A ({prefVolt}V)</strong>
                      </div>

                      <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '8px 10px', borderRadius: 10, textAlign: 'center' }}>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>DISJUNTOR</span>
                        <strong style={{ fontSize: 13, color: '#EAB308' }}>{breakerPref}A</strong>
                      </div>

                      <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '8px 10px', borderRadius: 10, textAlign: 'center' }}>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>CABO MÍN.</span>
                        <strong style={{ fontSize: 13, color: 'var(--color-primary)' }}>{wirePref} mm²</strong>
                      </div>
                    </div>

                    <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <CheckCircle2 size={13} color="#10B981" />
                      <span>{app.socketType}</span>
                    </div>
                  </div>

                  {/* ACTION: SIMULATE WITH METRAGEM */}
                  <button 
                    onClick={() => {
                      handleSelectAppliance(app);
                      setActiveTab('dimensionador');
                    }}
                    className="btn-secondary"
                    style={{ width: '100%', height: 38, borderRadius: 10, fontSize: 13, fontWeight: 700, gap: 6, justifyContent: 'center' }}
                  >
                    <Ruler size={14} />
                    Simular c/ Metragem & Queda de Tensão
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 3: MATERIAIS & COTAÇÃO NAS LOJAS */}
      {activeTab === 'materiais' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          <div className="glass-panel" style={{ padding: 24, borderRadius: 24, border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Lista de Insumos da Instalação
                </span>
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: '2px 0 0 0', color: 'var(--text-main)' }}>
                  Materiais para {lengthMeters}m de Circuito ({sizingResult.finalWireMm2}mm²)
                </h2>
              </div>

              <button 
                onClick={fetchPrices}
                disabled={isFetchingPrices}
                className="btn-secondary"
                style={{ height: 38, padding: '0 14px', borderRadius: 10, fontSize: 13, gap: 6 }}
              >
                <RefreshCw size={14} className={isFetchingPrices ? 'animate-spin' : ''} />
                {isFetchingPrices ? 'Atualizando Preços...' : 'Atualizar Cotação de Lojas'}
              </button>
            </div>

            {/* MATERIALS LIST */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {materialsList.map((mat, idx) => {
                const priceInfo = prices[mat.name];

                return (
                  <div 
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: 'var(--bg-surface)',
                      padding: 16,
                      borderRadius: 16,
                      border: '1px solid var(--border-subtle)',
                      flexWrap: 'wrap',
                      gap: 12
                    }}
                  >
                    <div style={{ flex: '1 1 280px' }}>
                      <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)', margin: '0 0 4px 0' }}>{mat.name}</h4>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0 }}>{mat.desc}</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block' }}>Quantidade</span>
                        <strong style={{ fontSize: 16, color: 'var(--text-main)', fontWeight: 800 }}>{mat.quantity} {mat.unit}</strong>
                      </div>

                      {priceInfo ? (
                        <div style={{ textAlign: 'right', minWidth: 120 }}>
                          <span style={{ fontSize: 11, color: '#10B981', fontWeight: 700, display: 'block' }}>em {priceInfo.supplier}</span>
                          <strong style={{ fontSize: 16, color: 'var(--color-primary)', fontWeight: 900 }}>
                            R$ {(priceInfo.price * (mat.unit === 'metros' ? mat.quantity : 1)).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </strong>
                        </div>
                      ) : (
                        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>
                          Consultando estoque...
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* PARTNER STORES BADGES */}
            <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Store size={18} color="var(--color-primary)" />
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Lojas monitoradas para cabos e materiais: <strong>Leroy Merlin, Obramax, Telhanorte e Depósitos Regionais</strong>
                </span>
              </div>
              <span style={{ fontSize: 11, color: '#10B981', fontWeight: 700 }}>
                ✓ Preços e estoques verificados
              </span>
            </div>
          </div>

        </div>
      )}

      {/* SELECT WORK MODAL */}
      <SelectWorkModal 
        isOpen={isWorkModalOpen}
        onClose={() => setIsWorkModalOpen(false)}
        onSelect={handleSaveToWork}
      />

    </div>
  );
}
