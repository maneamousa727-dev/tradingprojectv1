export type TradingStyle = 'SCALPING' | 'DAY_TRADING' | 'SWING' | 'POSITION' | 'GRID' | 'DCA' | 'ARBITRAGE' | 'ALGO';
export type CopyMode = 'ALL' | 'SELECTIVE' | 'PROPORTIONAL';

export interface Trader {
  id: string;
  name: string;
  displayName: string;
  avatar: string;
  bio: string;
  location: string;
  tradingStyle: TradingStyle;
  isVerified: boolean;
  isPro: boolean;
  rating: number;
  reviewCount: number;
  followers: number;
  following: number;
  totalCopiedTrades: number;
  returnRate: number;
  returnRateMonthly: number;
  winRate: number;
  avgProfit: number;
  maxDrawdown: number;
  sharpeRatio: number;
  riskScore: number;
  tradingPairs: string[];
  minCopyAmount: number;
  copyFee: number;
  feeType: 'MONTHLY' | 'PER_TRADE' | 'PROFIT_SHARE';
  feeValue: number;
  profitChart: number[];
  isActive: boolean;
  lastActiveAt: Date;
  createdAt: Date;
}

export interface CopyTrade {
  id: string;
  traderId: string;
  traderName: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  amount: number;
  entryPrice: number;
  exitPrice?: number;
  profit: number;
  profitPercent: number;
  status: 'OPEN' | 'CLOSED' | 'CANCELLED';
  copiedAt: Date;
  closedAt?: Date;
}

export interface CopySettings {
  traderId: string;
  enabled: boolean;
  mode: CopyMode;
  amount: number;
  maxPerTrade: number;
  maxDailyLoss: number;
  maxDailyTrades: number;
  stopLossPercent: number;
  takeProfitPercent: number;
  useTraderStopLoss: boolean;
  useTraderTakeProfit: boolean;
  allowedPairs: string[];
  excludedPairs: string[];
}

export interface TraderReview {
  id: string;
  traderId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  profit: number;
  duration: number;
  createdAt: Date;
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  type: string;
  author: string;
  authorId: string;
  price: number;
  isFree: boolean;
  rating: number;
  reviewCount: number;
  downloadCount: number;
  profit: number;
  winRate: number;
  maxDrawdown: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  tags: string[];
  compatiblePairs: string[];
  config: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}