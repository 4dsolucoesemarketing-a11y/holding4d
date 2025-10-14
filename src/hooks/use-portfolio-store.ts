import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Asset, PortfolioHistory } from '@/lib/data';
import { initialAssets, initialHistory as defaultInitialHistory } from '@/lib/data';

interface PortfolioState {
  assets: Asset[];
  monthlySalary: number;
  initialHistory: PortfolioHistory[];
  monthlyProfit: number;
  addAsset: (asset: Asset) => void;
  updateAsset: (asset: Asset) => void;
  deleteAsset: (assetId: string) => void;
  updateMonthlySalary: (salary: number) => void;
  reset: () => void;
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      assets: initialAssets,
      monthlySalary: 25000,
      initialHistory: defaultInitialHistory,
      monthlyProfit: 0,
      addAsset: (asset) => set((state) => ({ assets: [...state.assets, asset] })),
      updateAsset: (asset) =>
        set((state) => ({
          assets: state.assets.map((a) => (a.id === asset.id ? asset : a)),
        })),
      deleteAsset: (assetId) =>
        set((state) => ({
          assets: state.assets.filter((a) => a.id !== assetId),
        })),
      updateMonthlySalary: (salary) => set({ monthlySalary: salary }),
      reset: () => set({ assets: initialAssets, monthlySalary: 25000, initialHistory: defaultInitialHistory, monthlyProfit: 0 }),
    }),
    {
      name: 'portfolio-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
