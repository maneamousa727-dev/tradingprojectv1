import { create } from 'zustand';
import { Trade, Position, Order, Balance, TradingPair } from '@/types/trading';

interface TradingState {
  mode: 'DEMO' | 'REAL';
  currentPair: string;
  pairs: TradingPair[];
  trades: Trade[];
  positions: Position[];
  orders: Order[];
  balances: Balance[];
  isLoading: boolean;
  error: string | null;
  setMode: (mode: 'DEMO' | 'REAL') => void;
  setCurrentPair: (pair: string) => void;
  setPairs: (pairs: TradingPair[]) => void;
  setTrades: (trades: Trade[]) => void;
  addTrade: (trade: Trade) => void;
  setPositions: (positions: Position[]) => void;
  addPosition: (position: Position) => void;
  removePosition: (id: string) => void;
  setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  setBalances: (balances: Balance[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTradingStore = create<TradingState>((set) => ({
  mode: 'DEMO',
  currentPair: 'BTC/USDT',
  pairs: [],
  trades: [],
  positions: [],
  orders: [],
  balances: [],
  isLoading: false,
  error: null,
  setMode: (mode) => set({ mode }),
  setCurrentPair: (pair) => set({ currentPair: pair }),
  setPairs: (pairs) => set({ pairs }),
  setTrades: (trades) => set({ trades }),
  addTrade: (trade) => set((state) => ({ trades: [trade, ...state.trades] })),
  setPositions: (positions) => set({ positions }),
  addPosition: (position) => set((state) => ({ positions: [position, ...state.positions] })),
  removePosition: (id) => set((state) => ({ positions: state.positions.filter(p => p.id !== id) })),
  setOrders: (orders) => set({ orders }),
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  setBalances: (balances) => set({ balances }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));