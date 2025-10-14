import { useState, useEffect, useCallback, useMemo } from 'react';
import { useCollection } from '@/firebase/use-collection';
import { collection, query, where } from 'firebase/firestore';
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

  // Memoize collections to prevent re-renders
  const entradasCollection = useMemo(() => firestore ? collection(firestore, 'entradas') : null, [firestore]);
  const saidasCollection = useMemo(() => firestore ? collection(firestore, 'saidas') : null, [firestore]);
  const ativosCollection = useMemo(() => firestore ? collection(firestore, 'ativos') : null, [firestore]);
  const lucrosCollection = useMemo(() => firestore ? collection(firestore, 'lucros') : null, [firestore]);
  
  const { data: entradas, loading: loadingEntradas } = useCollection<FirestoreEntrada>(entradasCollection);
  const { data: saidas, loading: loadingSaidas } = useCollection<FirestoreSaida>(saidasCollection);
  const { data: ativos, loading: loadingAtivos } = useCollection<FirestoreAtivo>(ativosCollection);
  const { data: lucros, loading: loadingLucros } = useCollection<{ date: string, value: number }>(lucrosCollection);

  const calculateMetrics = useCallback(() => {
    if (!entradas || !saidas || !ativos || !lucros) {
        setMetrics(initialState);
        return;
    }

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);

    const entradasMes = entradas.filter(e => {
        const date = new Date(e.data);
        return date >= firstDayOfMonth;
    });

    const saidasMes = saidas.filter(s => {
        const date = new Date(s.data);
        return date >= firstDayOfMonth;
    });

    const totalEntradasMes = entradasMes.reduce((acc, e) => acc + e.valor, 0);
    const totalSaidas = saidasMes.reduce((acc, s) => acc + s.valor, 0);
    
    const totalAtivos = ativos.reduce((acc, a) => acc + a.valor, 0);
    const caixaEmAtivos = ativos.find(a => a.categoria === 'Caixa')?.valor || 0;
    
    // O total de entradas agora considera as entradas do mês mais o caixa disponível.
    const totalEntradas = totalEntradasMes + caixaEmAtivos;
    const lucroMes = totalEntradas - totalSaidas;

    const totalPatrimonial = totalAtivos; 
    
    // Find the last available profit record to determine the previous month's total assets
    const sortedLucros = [...lucros].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const ultimoLucro = sortedLucros[0]?.value || 0;
    
    // If we have history, last month's total is current total minus this month's profit.
    // If not, we assume the profit is the growth.
    const totalPatrimonialMesPassado = totalPatrimonial - lucroMes;

    const rentabilidadeMensal = totalPatrimonialMesPassado > 0 
        ? ((totalPatrimonial - totalPatrimonialMesPassado) / totalPatrimonialMesPassado) * 100 
        : (totalPatrimonial > 0 ? 100 : 0);

    const margemLucro = totalEntradas > 0 ? (lucroMes / totalEntradas) * 100 : 0;
    
    // Liquidez: Apenas o que é "Caixa"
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

  }, [entradas, saidas, ativos, lucros]);

  useEffect(() => {
    const isDataLoading = loadingEntradas || loadingSaidas || loadingAtivos || loadingLucros;
    setLoading(isDataLoading);
    if(!isDataLoading) {
      calculateMetrics();
    }
  }, [loadingEntradas, loadingSaidas, loadingAtivos, loadingLucros, calculateMetrics]);


  // Deprecated: recalculation is now automatic
  const forceRecalculate = useCallback(() => {
    calculateMetrics();
  }, [calculateMetrics]);

  return { metrics, loading, forceRecalculate, entradas, saidas, ativos };
};
