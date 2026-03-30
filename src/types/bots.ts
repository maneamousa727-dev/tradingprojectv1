export type BotType = 'DCA' | 'GRID' | 'SIGNAL' | 'AI';
export type BotStatus = 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR';
export type TradeDirection = 'LONG' | 'SHORT';

export interface Bot {
  id: string;
  name: string;
  type: BotType;
  status: BotStatus;
  symbol: string;
  direction: TradeDirection;
  baseOrderSize: number;
  safetyOrderSize: number;
  maxSafetyOrders: number;
  priceDeviation: number;
  takeProfitPercent: number;
  stopLossPercent?: number;
  totalInvested: number;
  totalProfit: number;
  dealsCount: number;
  winRate: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BotDeal {
  id: string;
  botId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  amount: number;
  price: number;
  profit: number;
  status: 'OPEN' | 'CLOSED';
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
}

export interface DCABotConfig extends BotConfig {
  type: 'DCA';
  martingaleCoefficient: number;
  useOrderStepScale: boolean;
  orderStepScalePercent: number;
}

export interface GridBotConfig extends BotConfig {
  type: 'GRID';
  gridLevels: number;
  gridStep: number;
  gridStartPrice: number;
  gridEndPrice: number;
}

export interface AIBotConfig extends BotConfig {
  type: 'AI';
  confidenceThreshold: number;
  indicators: string[];
  maxPositionSize: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface SignalBotConfig extends BotConfig {
  type: 'SIGNAL';
  signalSource: string;
  minConfidence: number;
  executeOnSignal: boolean;
}