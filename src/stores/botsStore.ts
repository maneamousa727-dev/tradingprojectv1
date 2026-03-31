import { create } from 'zustand';
import { Bot, BotDeal, BotTemplate, BotStatus, BotType } from '@/types/bots';

interface BotsState {
  bots: Bot[];
  deals: BotDeal[];
  templates: BotTemplate[];
  selectedBot: Bot | null;
  isLoading: boolean;
  error: string | null;
  setBots: (bots: Bot[]) => void;
  addBot: (bot: Bot) => void;
  updateBot: (id: string, updates: Partial<Bot>) => void;
  removeBot: (id: string) => void;
  setDeals: (deals: BotDeal[]) => void;
  addDeal: (deal: BotDeal) => void;
  setTemplates: (templates: BotTemplate[]) => void;
  setSelectedBot: (bot: Bot | null) => void;
  startBot: (id: string) => void;
  stopBot: (id: string) => void;
  pauseBot: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useBotsStore = create<BotsState>((set) => ({
  bots: [
    {
      id: '1',
      name: 'DCA BTC Aggressive',
      description: 'DCA strategy with aggressive martingale on BTC',
      type: 'DCA',
      status: 'RUNNING',
      symbol: 'BTC/USDT',
      direction: 'LONG',
      baseOrderSize: 100,
      safetyOrderSize: 50,
      maxSafetyOrders: 5,
      priceDeviation: 1,
      takeProfitPercent: 1.5,
      stopLossPercent: 5,
      totalInvested: 450,
      totalProfit: 125.50,
      dealsCount: 15,
      activeDeals: 2,
      winRate: 68,
      avgTradeDuration: 2.5,
      riskLevel: 'HIGH',
      profitChart: [100, 105, 103, 108, 112, 110, 115, 118, 120, 125],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Grid ETH Classic',
      description: 'Classic grid trading on ETH',
      type: 'GRID',
      status: 'RUNNING',
      symbol: 'ETH/USDT',
      direction: 'BOTH',
      baseOrderSize: 200,
      safetyOrderSize: 100,
      maxSafetyOrders: 10,
      priceDeviation: 0.5,
      takeProfitPercent: 0.5,
      stopLossPercent: 3,
      totalInvested: 800,
      totalProfit: 45.20,
      dealsCount: 32,
      activeDeals: 5,
      winRate: 75,
      avgTradeDuration: 1.2,
      riskLevel: 'MEDIUM',
      profitChart: [100, 102, 101, 104, 103, 106, 105, 107, 108, 110],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      name: 'AI Predictive Bot',
      description: 'AI-powered predictive trading',
      type: 'AI',
      status: 'PAUSED',
      symbol: 'SOL/USDT',
      direction: 'LONG',
      baseOrderSize: 150,
      safetyOrderSize: 75,
      maxSafetyOrders: 3,
      priceDeviation: 2,
      takeProfitPercent: 2,
      stopLossPercent: 4,
      totalInvested: 300,
      totalProfit: 89.00,
      dealsCount: 8,
      activeDeals: 0,
      winRate: 72,
      avgTradeDuration: 4.0,
      riskLevel: 'MEDIUM',
      profitChart: [100, 103, 106, 108, 112, 115, 113, 117, 120, 125],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '4',
      name: 'Signal Copier',
      description: 'Automatically copy signals',
      type: 'SIGNAL',
      status: 'STOPPED',
      symbol: 'BNB/USDT',
      direction: 'LONG',
      baseOrderSize: 100,
      safetyOrderSize: 50,
      maxSafetyOrders: 5,
      priceDeviation: 1.5,
      takeProfitPercent: 1.5,
      stopLossPercent: 6,
      totalInvested: 200,
      totalProfit: -15.30,
      dealsCount: 5,
      activeDeals: 0,
      winRate: 40,
      avgTradeDuration: 6.0,
      riskLevel: 'LOW',
      profitChart: [100, 98, 96, 94, 92, 90],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ],
  deals: [
    {
      id: 'd1',
      botId: '1',
      botName: 'DCA BTC Aggressive',
      symbol: 'BTC/USDT',
      side: 'BUY',
      amount: 0.01,
      price: 44500,
      cost: 445,
      profit: 25.50,
      profitPercent: 1.65,
      status: 'OPEN',
      safetyOrdersUsed: 1,
      openedAt: new Date(),
    },
  ],
  templates: [
    { id: 't1', name: 'Conservative DCA', type: 'DCA', description: 'Safe DCA with tight stops', riskLevel: 'LOW', expectedReturn: 15, winRate: 70, config: {}, isPremium: false, downloads: 1500, rating: 4.5, author: 'TradeFlow' },
    { id: 't2', name: 'Aggressive Grid', type: 'GRID', description: 'High frequency grid trading', riskLevel: 'HIGH', expectedReturn: 40, winRate: 65, config: {}, isPremium: false, downloads: 2200, rating: 4.2, author: 'TradeFlow' },
    { id: 't3', name: 'AI Smart Trading', type: 'AI', description: 'AI-powered trend following', riskLevel: 'MEDIUM', expectedReturn: 25, winRate: 68, config: {}, isPremium: true, downloads: 3100, rating: 4.8, author: 'AI Expert' },
    { id: 't4', name: 'Arbitrage Hunter', type: 'ARBITRAGE', description: 'Cross-exchange arbitrage', riskLevel: 'MEDIUM', expectedReturn: 20, winRate: 80, config: {}, isPremium: true, downloads: 800, rating: 4.0, author: 'TradeFlow' },
  ],
  selectedBot: null,
  isLoading: false,
  error: null,
  setBots: (bots) => set({ bots }),
  addBot: (bot) => set((state) => ({ bots: [...state.bots, bot] })),
  updateBot: (id, updates) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, ...updates } : b)
  })),
  removeBot: (id) => set((state) => ({ bots: state.bots.filter(b => b.id !== id) })),
  setDeals: (deals) => set({ deals }),
  addDeal: (deal) => set((state) => ({ deals: [deal, ...state.deals] })),
  setTemplates: (templates) => set({ templates }),
  setSelectedBot: (selectedBot) => set({ selectedBot }),
  startBot: (id) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, status: 'RUNNING' as BotStatus } : b)
  })),
  stopBot: (id) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, status: 'STOPPED' as BotStatus } : b)
  })),
  pauseBot: (id) => set((state) => ({
    bots: state.bots.map(b => b.id === id ? { ...b, status: 'PAUSED' as BotStatus } : b)
  })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));