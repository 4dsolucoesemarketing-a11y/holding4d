export type Asset = {
  id: string;
  name: string;
  category: 'Ações' | 'Cripto' | 'Imóveis' | 'Caixa' | 'Produtos' | 'Infoprodutos';
  value: number;
  acquisitionDate: string;
  status: 'ativo' | 'vendido' | 'obsoleto';
  variation?: number; // Optional variation for display
  notes?: string;
};

export type PortfolioHistory = {
  date: string;
  value: number;
};

const initialAssets: Asset[] = [
  { id: '1', name: 'Ações (Nomad)', category: 'Ações', value: 320000, acquisitionDate: '2023-01-15', status: 'ativo', variation: 8.1 },
  { id: '2', name: 'Criptomoedas', category: 'Cripto', value: 240000, acquisitionDate: '2022-06-20', status: 'ativo', variation: 3.5 },
  { id: '3', name: 'Imóveis', category: 'Imóveis', value: 480000, acquisitionDate: '2021-03-10', status: 'ativo', variation: 0.2 },
  { id: '4', name: 'Caixa / Reserva', category: 'Caixa', value: 120000, acquisitionDate: '2020-01-01', status: 'ativo', variation: 0.0 },
  { id: '5', name: 'Estoque (Touchik)', category: 'Produtos', value: 65000, acquisitionDate: '2023-08-01', status: 'ativo', variation: -2.0 },
  { id: '6', name: 'Infoprodutos 4D', category: 'Infoprodutos', value: 20300, acquisitionDate: '2023-05-01', status: 'ativo', variation: 12.0 },
];

const initialHistory: PortfolioHistory[] = [
    { date: '2024-11-01', value: 1100000 },
    { date: '2024-12-01', value: 1125000 },
    { date: '2025-01-01', value: 1150000 },
    { date: '2025-02-01', value: 1130000 },
    { date: '2025-03-01', value: 1180000 },
    { date: '2025-04-01', value: 1210000 },
    { date: '2025-05-01', value: 1190000 },
    { date: '2025-06-01', value: 1220000 },
    { date: '2025-07-01', value: 1230000 },
    { date: '2025-08-01', value: 1205000 },
    { date: '2025-09-01', value: 1192100 },
    { date: '2025-10-01', value: 1245300 }
];

const calculatePortfolioData = (assets: Asset[]) => {
  const total = assets.reduce((sum, asset) => sum + asset.value, 0);
  const categorias = assets.reduce((acc, asset) => {
    const key = asset.category.toLowerCase();
    if (!acc[key]) {
      acc[key] = 0;
    }
    acc[key] += asset.value;
    return acc;
  }, {} as Record<string, number>);

  return {
    assets,
    total,
    variacaoMensal: 4.2, // This will need to be calculated dynamically later
    lucroAcumulado: 52100, // This will need to be calculated dynamically later
    categorias,
    historico: initialHistory
  };
};

export const portfolioData = calculatePortfolioData(initialAssets);

export const user = {
    name: 'Iniciado',
    email: 'iniciado@4d.com',
    avatarUrl: 'https://picsum.photos/seed/user/100/100'
}
