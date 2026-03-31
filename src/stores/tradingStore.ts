import { create } from 'zustand';
import { Position, Order, Trade, Balance, TradeMode, MarketPair } from '@/types/trading';

interface TradingState {
  mode: TradeMode;
  pairs: MarketPair[];
  currentPair: string;
  positions: Position[];
  orders: Order[];
  trades: Trade[];
  balances: Balance[];
  isLoading: boolean;
  error: string | null;
  setMode: (mode: TradeMode) => void;
  setPairs: (pairs: MarketPair[]) => void;
  setCurrentPair: (pair: string) => void;
  setPositions: (positions: Position[]) => void;
  addPosition: (position: Position) => void;
  removePosition: (id: string) => void;
  setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  setTrades: (trades: Trade[]) => void;
  addTrade: (trade: Trade) => void;
  setBalances: (balances: Balance[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTradingStore = create<TradingState>((set) => ({
  mode: 'DEMO',
  pairs: [
    { symbol: 'BTC/USDT', baseAsset: 'BTC', quoteAsset: 'USDT', price: 45234.56, priceChange: 1110.24, priceChangePercent: 2.51, high24h: 45890.00, low24h: 43500.00, volume24h: 12500, quoteVolume24h: 565000000, bid: 45230.00, ask: 45239.00, spread: 9 },
    { symbol: 'ETH/USDT', baseAsset: 'ETH', quoteAsset: 'USDT', price: 2456.78, priceChange: 45.67, priceChangePercent: 1.89, high24h: 2480.00, low24h: 2380.00, volume24h: 89000, quoteVolume24h: 218000000, bid: 2456.00, ask: 2457.50, spread: 1.5 },
    { symbol: 'SOL/USDT', baseAsset: 'SOL', quoteAsset: 'USDT', price: 123.45, priceChange: -1.55, priceChangePercent: -1.24, high24h: 128.00, low24h: 120.00, volume24h: 456000, quoteVolume24h: 56300000, bid: 123.40, ask: 123.50, spread: 0.1 },
    { symbol: 'BNB/USDT', baseAsset: 'BNB', quoteAsset: 'USDT', price: 312.67, priceChange: 2.42, priceChangePercent: 0.78, high24h: 318.00, low24h: 305.00, volume24h: 234000, quoteVolume24h: 73100000, bid: 312.60, ask: 312.75, spread: 0.15 },
  ],
  currentPair: 'BTC/USDT',
  positions: [
    { id: '1', symbol: 'BTC/USDT', side: 'LONG', amount: 0.05, entryPrice: 44500, markPrice: 45234.56, unrealizedPnl: 36.73, unrealizedPnlPercent: 1.65, leverage: 10, marginType: 'ISOLATED', margin: 222.5, stopLoss: 43000, takeProfit: 47000, mode: 'DEMO', openedAt: new Date() },
    { id: '2', symbol: 'ETH/USDT', side: 'SHORT', amount: 1.0, entryPrice: 2500, markPrice: 2456.78, unrealizedPnl: 43.22, unrealizedPnlPercent: 1.73, leverage: 5, marginType: 'ISOLATED', margin: 500, stopLoss: 2600, takeProfit: 2300, mode: 'DEMO', openedAt: new Date() },
  ],
  orders: [],
  trades: [
    { id: '1', symbol: 'BTC/USDT', side: 'BUY', type: 'MARKET', price: 44500, amount: 0.05, filled: 0.05, cost: 2225, fee: 0.56, feeAsset: 'USDT', status: 'FILLED', mode: 'DEMO', realizedPnl: 36.73, createdAt: new Date(), closedAt: new Date() },
    { id: '2', symbol: 'ETH/USDT', side: 'SELL', type: 'LIMIT', price: 2500, amount: 1.0, filled: 1.0, cost: 2500, fee: 0.63, feeAsset: 'USDT', status: 'FILLED', mode: 'DEMO', createdAt: new Date() },
  ],
  balances: [
    { asset: 'USDT', free: 10000, locked: 0, total: 10000, usdValue: 10000, change24h: 2.5 },
    { asset: 'BTC', free: 0.05, locked: 0, total: 0.05, usdValue: 2261.73, change24h: 2.51 },
    { asset: 'ETH', free: 0.5, locked: 0, total: 0.5, usdValue: 1228.39, change24h: 1.89 },
  ],
  isLoading: false,
  error: null,
  setMode: (mode) => set({ mode }),
  setPairs: (pairs) => set({ pairs }),
  setCurrentPair: (currentPair) => set({ currentPair }),
  setPositions: (positions) => set({ positions }),
  addPosition: (position) => set((state) => ({ positions: [position, ...state.positions] })),
  removePosition: (id) => set((state) => ({ positions: state.positions.filter(p => p.id !== id) })),
  setOrders: (orders) => set({ orders }),
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  setTrades: (trades) => set({ trades }),
  addTrade: (trade) => set((state) => ({ trades: [trade, ...state.trades] })),
  setBalances: (balances) => set({ balances }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));