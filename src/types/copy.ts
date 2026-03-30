export interface CopiedTrader {
  id: string;
  name: string;
  avatar?: string;
  description: string;
  returnRate: number;
  winRate: number;
  totalTrades: number;
  followers: number;
  monthlyFee: number;
  isVerified: boolean;
  pairs: string[];
  tradingStyle: 'SCALPING' | 'SWING' | 'GRID' | 'DCA' | 'HYBRID';
  lastTradeAt: Date;
  createdAt: Date;
}

export interface CopySettings {
  traderId: string;
  copyMode: 'ALL' | 'SELECTIVE';
  amount: number;
  maxPerTrade: number;
  maxDailyLoss: number;
  stopLossPercent: number;
  enabled: boolean;
}

export interface CopiedTrade {
  id: string;
  traderId: string;
  originalTradeId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  amount: number;
  price: number;
  profit: number;
  copiedAt: Date;
  closedAt?: Date;
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  type: 'DCA' | 'GRID' | 'SIGNAL' | 'TREND' | 'CUSTOM';
  price: number;
  rating: number;
  reviews: number;
  profit: number;
  trades: number;
  compatible: string[];
  author: string;
  createdAt: Date;
}

export interface Signal {
  id: string;
  source: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  entryPrice: number;
  takeProfit: number;
  stopLoss: number;
  confidence: number;
  createdAt: Date;
  expiresAt: Date;
}