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

export const initialAssets: Asset[] = [];

export const initialHistory: PortfolioHistory[] = [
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

export const user = {
    name: 'Kaique (Holding 4D)',
    email: 'kaique@holding4d.com',
    avatarUrl: 'https://picsum.photos/seed/user/100/100'
}

export type FirestoreEntrada = {
    id?: string;
    nome: string;
    valor: number;
    data: string;
}

export type FirestoreSaida = {
    id?: string;
    nome: string;
    valor: number;
    data: string;
}

export type FirestoreAtivo = {
    id?: string;
    nome: string;
    categoria: 'Ações' | 'Cripto' | 'Imóveis' | 'Produtos' | 'Infoprodutos' | 'Caixa';
    valor: number;
    data: string;
}
