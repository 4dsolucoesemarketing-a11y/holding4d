import { useState, useEffect, useCallback, useMemo } from 'react';
import { useCollection } from '@/firebase/use-collection';
import { collection } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { FirestoreAtivo, FirestoreEntrada, FirestoreSaida } from '@/lib/data';

export interface PatrimonioMetrics {
  totalPatrimonial: number;
  lucroMes: number;
  totalEntradas: number;
  totalSaidas: number;
  caixa: number;
  rentabilidadeMensal: number;
  liquidezPatrimonial: number;
  margemLucro: number;
  distribution: {
    categories: { [key: string]: number };
    maxCategoryName: string;
    maxCategoryPercentage: number;
  };
  lucroHistory: { date: string; value: number }[];
}

const initialState: PatrimonioMetrics = {
  totalPatrimonial: 0,
  lucroMes: 0,
  totalEntradas: 0,
  totalSaidas: 0,
  caixa: 0,
  rentabilidadeMensal: 0,
  liquidezPatrimonial: 0,
  margemLucro: 0,
  distribution: {
    categories: {},
    maxCategoryName: 'N/A',
    maxCategoryPercentage: 0,
  },
  lucroHistory: [],
};

export const usePatrimonio = () => {
  const firestore = useFirestore();
  const [metrics, setMetrics] = useState<PatrimonioMetrics>(initialState);
  const [loading, setLoading] = useState(true);
  const [recalcTrigger, setRecalcTrigger] = useState(0);

  const { data: entradas } = useCollection<FirestoreEntrada>(firestore ? collection(firestore, 'entradas') : null);
  const { data: saidas } = useCollection<FirestoreSaida>(firestore ? collection(firestore, 'saidas') : null);
  const { data: ativos } = useCollection<FirestoreAtivo>(firestore ? collection(firestore, 'ativos') : null);
  // Placeholder for historical profit data
  const { data: lucros } = useCollection<{ date: string, value: number }>(firestore ? collection(firestore, 'lucros') : null);

  const calculateMetrics = useCallback(() => {
    setLoading(true);
    
    if (!entradas || !saidas || !ativos || !lucros) {
        setMetrics(initialState);
        setLoading(false);
        return;
    }

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const entradasMes = entradas.filter(e => {
        const date = new Date(e.data);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const saidasMes = saidas.filter(s => {
        const date = new Date(s.data);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const totalEntradas = entradasMes.reduce((acc, e) => acc + e.valor, 0);
    const totalSaidas = saidasMes.reduce((acc, s) => acc + s.valor, 0);
    const totalAtivos = ativos.reduce((acc, a) => acc + a.valor, 0);
    const caixaEmAtivos = ativos.find(a => a.categoria === 'Caixa')?.valor || 0;

    const lucroMes = totalEntradas - totalSaidas;

    // To calculate rentabilidade, we need patrimonio from last month
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    // This is a simplification. A real scenario would need snapshots of patrimonio.
    // For now, we simulate last month's patrimonio by subtracting this month's profit from current total assets.
    const totalPatrimonialMesPassado = totalAtivos - lucroMes;
    const totalPatrimonial = totalAtivos; // Patrimônio total agora é a soma dos ativos

    const rentabilidadeMensal = totalPatrimonialMesPassado > 0 ? ((totalPatrimonial - totalPatrimonialMesPassado) / totalPatrimonialMesPassado) * 100 : (totalPatrimonial > 0 ? 100 : 0);
    const margemLucro = totalEntradas > 0 ? (lucroMes / totalEntradas) * 100 : 0;
    const liquidezPatrimonial = totalPatrimonial > 0 ? (caixaEmAtivos / totalPatrimonial) * 100 : 0;

    const distribution = ativos.reduce((acc, a) => {
        if (!acc[a.categoria]) {
            acc[a.categoria] = 0;
        }
        acc[a.categoria] += a.valor;
        return acc;
    }, {} as { [key: string]: number });

    let maxCategoryName = 'N/A';
    let maxCategoryValue = 0;
    for (const cat in distribution) {
        if (distribution[cat] > maxCategoryValue) {
            maxCategoryValue = distribution[cat];
            maxCategoryName = cat;
        }
    }
    const maxCategoryPercentage = totalPatrimonial > 0 ? (maxCategoryValue / totalPatrimonial) * 100 : 0;
    
    setMetrics({
      totalPatrimonial,
      lucroMes,
      totalEntradas,
      totalSaidas,
      caixa: caixaEmAtivos,
      rentabilidadeMensal,
      liquidezPatrimonial,
      margemLucro,
      distribution: {
        categories: distribution,
        maxCategoryName,
        maxCategoryPercentage,
      },
      lucroHistory: lucros.map(l => ({...l, date: l.date.split('T')[0]})).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()) || [],
    });

    setLoading(false);
  }, [entradas, saidas, ativos, lucros]);

  useEffect(() => {
    calculateMetrics();
  }, [entradas, saidas, ativos, lucros, recalcTrigger, calculateMetrics]);

  const forceRecalculate = () => {
    setRecalcTrigger(v => v + 1);
  };

  return { metrics, loading, forceRecalculate };
};
