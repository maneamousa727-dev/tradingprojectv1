export type TradeSide = 'BUY' | 'SELL';
export type TradeType = 'MARKET' | 'LIMIT' | 'STOP_LIMIT' | 'OCO' | 'TRAILING_STOP';
export type OrderStatus = 'PENDING' | 'FILLED' | 'CANCELLED' | 'EXPIRED' | 'PARTIALLY_FILLED';
export type PositionSide = 'LONG' | 'SHORT';
export type Timeframe = '1m' | '5m' | '15m' | '30m' | '1H' | '4H' | '1D' | '1W' | '1M';
export type TradeMode = 'DEMO' | 'REAL';

export interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Trade {
  id: string;
  symbol: string;
  side: TradeSide;
  type: TradeType;
  price: number;
  amount: number;
  filled: number;
  cost: number;
  fee: number;
  feeAsset: string;
  status: OrderStatus;
  stopLoss?: number;
  takeProfit?: number;
  trailingStop?: number;
  trailingStopPercent?: number;
  mode: TradeMode;
  realizedPnl?: number;
  createdAt: Date;
  closedAt?: Date;
}

export interface Position {
  id: string;
  symbol: string;
  side: PositionSide;
  amount: number;
  entryPrice: number;
  markPrice: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
  liquidationPrice?: number;
  leverage: number;
  marginType: 'ISOLATED' | 'CROSSED';
  margin: number;
  stopLoss?: number;
  takeProfit?: number;
  mode: TradeMode;
  openedAt: Date;
}

export interface Order {
  id: string;
  symbol: string;
  side: TradeSide;
  type: TradeType;
  price?: number;
  stopPrice?: number;
  amount: number;
  filled: number;
  remaining: number;
  status: OrderStatus;
  timeInForce: 'GTC' | 'IOC' | 'FOK' | 'GTD';
  stopLoss?: number;
  takeProfit?: number;
  mode: TradeMode;
  createdAt: Date;
  updatedAt: Date;
}

export interface Balance {
  asset: string;
  free: number;
  locked: number;
  total: number;
  usdValue: number;
  change24h: number;
}

export interface MarketPair {
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  price: number;
  priceChange: number;
  priceChangePercent: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  quoteVolume24h: number;
  bid: number;
  ask: number;
  spread: number;
  openInterest?: number;
  fundingRate?: number;
  nextFundingTime?: Date;
}

export interface OrderBookLevel {
  price: number;
  amount: number;
  total: number;
}

export interface OrderBook {
  symbol: string;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  timestamp: number;
}

export interface Ticker {
  symbol: string;
  last: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: number;
  quoteVolume: number;
}