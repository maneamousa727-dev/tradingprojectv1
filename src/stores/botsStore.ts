import { create } from 'zustand';
import { Bot, BotDeal, BotConfig } from '@/types/bots';

interface BotsState {
  bots: Bot[];
  deals: BotDeal[];
  selectedBot: Bot | null;
  isRunning: boolean;
  error: string | null;
  setBots: (bots: Bot[]) => void;
  addBot: (bot: Bot) => void;
  updateBot: (id: string, updates: Partial<Bot>) => void;
  removeBot: (id: string) => void;
  setSelectedBot: (bot: Bot | null) => void;
  setDeals: (deals: BotDeal[]) => void;
  addDeal: (deal: BotDeal) => void;
  setRunning: (running: boolean) => void;
  setError: (error: string | null) => void;
  startBot: (id: string) => void;
  stopBot: (id: string) => void;
  pauseBot: (id: string) => void;
}

export const useBotsStore = create<BotsState>((set) => ({
  bots: [],
  deals: [],
  selectedBot: null,
  isRunning: false,
  error: null,
  setBots: (bots) => set({ bots }),
  addBot: (bot) => set((state) => ({ bots: [...state.bots, bot] })),
  updateBot: (id, updates) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, ...updates } : b)
  })),
  removeBot: (id) => set((state) => ({ bots: state.bots.filter(b => b.id !== id) })),
  setSelectedBot: (selectedBot) => set({ selectedBot }),
  setDeals: (deals) => set({ deals }),
  addDeal: (deal) => set((state) => ({ deals: [deal, ...state.deals] })),
  setRunning: (isRunning) => set({ isRunning }),
  setError: (error) => set({ error }),
  startBot: (id) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, status: 'RUNNING' } : b)
  })),
  stopBot: (id) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, status: 'STOPPED' } : b)
  })),
  pauseBot: (id) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, status: 'PAUSED' } : b)
  })),
}));