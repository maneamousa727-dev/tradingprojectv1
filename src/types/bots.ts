export type BotType = 'DCA' | 'GRID' | 'SIGNAL' | 'AI' | 'ARBITRAGE' | 'HEDGE' | 'MARTINGALE';
export type BotStatus = 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR' | 'STARTING';
export type BotDirection = 'LONG' | 'SHORT' | 'BOTH';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'AGGRESSIVE';

export interface Bot {
  id: string;
  name: string;
  description: string;
  type: BotType;
  status: BotStatus;
  symbol: string;
  direction: BotDirection;
  baseOrderSize: number;
  safetyOrderSize: number;
  maxSafetyOrders: number;
  priceDeviation: number;
  takeProfitPercent: number;
  stopLossPercent?: number;
  totalInvested: number;
  totalProfit: number;
  dealsCount: number;
  activeDeals: number;
  winRate: number;
  avgTradeDuration: number;
  riskLevel: RiskLevel;
  profitChart: number[];
  createdAt: Date;
  updatedAt: Date;
}

export interface BotDeal {
  id: string;
  botId: string;
  botName: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  amount: number;
  price: number;
  cost: number;
  profit: number;
  profitPercent: number;
  status: 'OPEN' | 'CLOSED' | 'CANCELLED';
  safetyOrdersUsed: number;
  openedAt: Date;
  closedAt?: Date;
}

export interface BotConfig {
  pair: string;
  strategy: string;
  baseOrderSize: number;
  safetyOrderSize: number;
  maxSafetyOrders: number;
  priceDeviation: number;
  safetyOrderStep: number;
  takeProfitPercent: number;
  stopLossPercent?: number;
  maxActiveDeals: number;
  cooldownAfterStop: number;
  trailingStopEnabled: boolean;
  trailingDeviation: number;
  enabled: boolean;
}

export interface DCABotConfig extends BotConfig {
  type: 'DCA';
  martingaleCoefficient: number;
  useOrderStepScale: boolean;
  orderStepScalePercent: number;
  maxPositionSize: number;
}

export interface GridBotConfig extends BotConfig {
  type: 'GRID';
  gridLevels: number;
  gridStep: number;
  gridStartPrice: number;
  gridEndPrice: number;
  isLong: boolean;
}

export interface AIBotConfig extends BotConfig {
  type: 'AI';
  model: string;
  confidenceThreshold: number;
  indicators: string[];
  maxPositionSize: number;
  riskLevel: RiskLevel;
  autoAdjust: boolean;
}

export interface SignalBotConfig extends BotConfig {
  type: 'SIGNAL';
  signalSource: string;
  minConfidence: number;
  executeOnSignal: boolean;
}

export interface ArbitrageBotConfig extends BotConfig {
  type: 'ARBITRAGE';
  exchange1: string;
  exchange2: string;
  minSpread: number;
}

export interface BotTemplate {
  id: string;
  name: string;
  type: BotType;
  description: string;
  riskLevel: RiskLevel;
  expectedReturn: number;
  winRate: number;
  config: Partial<BotConfig>;
  isPremium: boolean;
  downloads: number;
  rating: number;
  author: string;
}

export interface BotAnalytics {
  botId: string;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  profitFactor: number;
  sharpeRatio: number;
  maxDrawdown: number;
  avgWin: number;
  avgLoss: number;
  largestWin: number;
  largestLoss: number;
  consecutiveWins: number;
  consecutiveLosses: number;
  avgHoldingTime: number;
  profitDistribution: { range: string; count: number }[];
}