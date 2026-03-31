import { create } from 'zustand';
import { Position, Order, Trade, Balance, TradeMode, MarketPair } from '@/types/trading';
import { ExchangeApiConfig } from '@/lib/exchanges/manager';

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
  activeApiConfig: ExchangeApiConfig | null;
  allPairs: string[];
  prices: Map<string, number>;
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
  setActiveApiConfig: (config: ExchangeApiConfig | null) => void;
  setAllPairs: (pairs: string[]) => void;
  updatePrice: (symbol: string, price: number) => void;
  fetchPairsFromBinance: (apiId: string) => Promise<void>;
  fetchPricesFromBinance: (apiId: string) => Promise<void>;
  fetchKlinesFromBinance: (apiId: string, symbol: string, interval: string, limit: number) => Promise<any[]>;
}

export const useTradingStore = create<TradingState>((set, get) => ({
  mode: 'DEMO',
  pairs: [
    { symbol: 'BTCUSDT', baseAsset: 'BTC', quoteAsset: 'USDT', price: 45234.56, priceChange: 1110.24, priceChangePercent: 2.51, high24h: 45890.00, low24h: 43500.00, volume24h: 12500, quoteVolume24h: 565000000, bid: 45230.00, ask: 45239.00, spread: 9 },
    { symbol: 'ETHUSDT', baseAsset: 'ETH', quoteAsset: 'USDT', price: 2456.78, priceChange: 45.67, priceChangePercent: 1.89, high24h: 2480.00, low24h: 2380.00, volume24h: 89000, quoteVolume24h: 218000000, bid: 2456.00, ask: 2457.50, spread: 1.5 },
    { symbol: 'SOLUSDT', baseAsset: 'SOL', quoteAsset: 'USDT', price: 123.45, priceChange: -1.55, priceChangePercent: -1.24, high24h: 128.00, low24h: 120.00, volume24h: 456000, quoteVolume24h: 56300000, bid: 123.40, ask: 123.50, spread: 0.1 },
    { symbol: 'BNBUSDT', baseAsset: 'BNB', quoteAsset: 'USDT', price: 312.67, priceChange: 2.42, priceChangePercent: 0.78, high24h: 318.00, low24h: 305.00, volume24h: 234000, quoteVolume24h: 73100000, bid: 312.60, ask: 312.75, spread: 0.15 },
    { symbol: 'XRPUSDT', baseAsset: 'XRP', quoteAsset: 'USDT', price: 0.5678, priceChange: 0.0177, priceChangePercent: 3.21, high24h: 0.5800, low24h: 0.5400, volume24h: 178000000, quoteVolume24h: 101000000, bid: 0.5677, ask: 0.5679, spread: 0.0002 },
    { symbol: 'ADAUSDT', baseAsset: 'ADA', quoteAsset: 'USDT', price: 0.45, priceChange: 0.01, priceChangePercent: 2.3, high24h: 0.46, low24h: 0.43, volume24h: 500000000, quoteVolume24h: 225000000, bid: 0.449, ask: 0.451, spread: 0.002 },
    { symbol: 'DOGEUSDT', baseAsset: 'DOGE', quoteAsset: 'USDT', price: 0.082, priceChange: 0.003, priceChangePercent: 3.8, high24h: 0.085, low24h: 0.078, volume24h: 8000000000, quoteVolume24h: 656000000, bid: 0.0819, ask: 0.0821, spread: 0.0002 },
    { symbol: 'DOTUSDT', baseAsset: 'DOT', quoteAsset: 'USDT', price: 7.25, priceChange: 0.15, priceChangePercent: 2.1, high24h: 7.40, low24h: 7.00, volume24h: 30000000, quoteVolume24h: 217500000, bid: 7.24, ask: 7.26, spread: 0.02 },
    { symbol: 'MATICUSDT', baseAsset: 'MATIC', quoteAsset: 'USDT', price: 0.72, priceChange: -0.02, priceChangePercent: -2.7, high24h: 0.75, low24h: 0.70, volume24h: 400000000, quoteVolume24h: 288000000, bid: 0.719, ask: 0.721, spread: 0.002 },
    { symbol: 'LINKUSDT', baseAsset: 'LINK', quoteAsset: 'USDT', price: 14.50, priceChange: 0.50, priceChangePercent: 3.6, high24h: 15.00, low24h: 13.80, volume24h: 50000000, quoteVolume24h: 725000000, bid: 14.49, ask: 14.51, spread: 0.02 },
    { symbol: 'AVAXUSDT', baseAsset: 'AVAX', quoteAsset: 'USDT', price: 35.80, priceChange: 1.20, priceChangePercent: 3.5, high24h: 36.50, low24h: 34.00, volume24h: 15000000, quoteVolume24h: 537000000, bid: 35.79, ask: 35.81, spread: 0.02 },
    { symbol: 'LTCUSDT', baseAsset: 'LTC', quoteAsset: 'USDT', price: 72.50, priceChange: 1.50, priceChangePercent: 2.1, high24h: 74.00, low24h: 70.00, volume24h: 5000000, quoteVolume24h: 362500000, bid: 72.49, ask: 72.51, spread: 0.02 },
  ],
  currentPair: 'BTCUSDT',
  positions: [
    { id: '1', symbol: 'BTCUSDT', side: 'LONG', amount: 0.05, entryPrice: 44500, markPrice: 45234.56, unrealizedPnl: 36.73, unrealizedPnlPercent: 1.65, leverage: 10, marginType: 'ISOLATED', margin: 222.5, stopLoss: 43000, takeProfit: 47000, mode: 'DEMO', openedAt: new Date() },
    { id: '2', symbol: 'ETHUSDT', side: 'SHORT', amount: 1.0, entryPrice: 2500, markPrice: 2456.78, unrealizedPnl: 43.22, unrealizedPnlPercent: 1.73, leverage: 5, marginType: 'ISOLATED', margin: 500, stopLoss: 2600, takeProfit: 2300, mode: 'DEMO', openedAt: new Date() },
  ],
  orders: [],
  trades: [
    { id: '1', symbol: 'BTCUSDT', side: 'BUY', type: 'MARKET', price: 44500, amount: 0.05, filled: 0.05, cost: 2225, fee: 0.56, feeAsset: 'USDT', status: 'FILLED', mode: 'DEMO', realizedPnl: 36.73, createdAt: new Date(), closedAt: new Date() },
    { id: '2', symbol: 'ETHUSDT', side: 'SELL', type: 'LIMIT', price: 2500, amount: 1.0, filled: 1.0, cost: 2500, fee: 0.63, feeAsset: 'USDT', status: 'FILLED', mode: 'DEMO', createdAt: new Date() },
  ],
  balances: [
    { asset: 'USDT', free: 10000, locked: 0, total: 10000, usdValue: 10000, change24h: 2.5 },
    { asset: 'BTC', free: 0.05, locked: 0, total: 0.05, usdValue: 2261.73, change24h: 2.51 },
    { asset: 'ETH', free: 0.5, locked: 0, total: 0.5, usdValue: 1228.39, change24h: 1.89 },
  ],
  isLoading: false,
  error: null,
  activeApiConfig: null,
  allPairs: [],
  prices: new Map(),
  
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
  setActiveApiConfig: (activeApiConfig) => set({ activeApiConfig }),
  setAllPairs: (allPairs) => set({ allPairs }),
  updatePrice: (symbol, price) => set((state) => {
    const newPrices = new Map(state.prices);
    newPrices.set(symbol, price);
    const newPairs = state.pairs.map(p => 
      p.symbol === symbol ? { ...p, price, priceChange: price - (p.price - p.priceChange), priceChangePercent: ((price - (p.price - p.priceChange)) / (p.price - p.priceChange)) * 100 } : p
    );
    return { prices: newPrices, pairs: newPairs };
  }),
  
  fetchPairsFromBinance: async (apiId) => {
    set({ isLoading: true });
    try {
      const { getExchangeManager } = await import('@/lib/exchanges/manager');
      const manager = getExchangeManager();
      const pairs = await manager.fetchBinancePairs(apiId);
      set({ allPairs: pairs, isLoading: false });
    } catch (e: any) {
      set({ error: e.message, isLoading: false });
    }
  },
  
  fetchPricesFromBinance: async (apiId) => {
    try {
      const { getExchangeManager } = await import('@/lib/exchanges/manager');
      const manager = getExchangeManager();
      const prices = await manager.fetchBinancePrices(apiId);
      const newPairs = get().pairs.map(p => {
        const price = prices.get(p.symbol);
        if (price) {
          const priceChange = price - (p.price - p.priceChange);
          return { ...p, price, priceChange, priceChangePercent: (priceChange / (price - priceChange)) * 100 };
        }
        return p;
      });
      set({ prices, pairs: newPairs });
    } catch (e: any) {
      set({ error: e.message });
    }
  },
  
  fetchKlinesFromBinance: async (apiId, symbol, interval, limit) => {
    try {
      const { getExchangeManager } = await import('@/lib/exchanges/manager');
      const manager = getExchangeManager();
      return await manager.fetchBinanceKlines(apiId, symbol, interval, limit);
    } catch (e: any) {
      set({ error: e.message });
      return [];
    }
  },
}));