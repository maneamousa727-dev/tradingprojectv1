export type SignalType = 'BUY' | 'SELL' | 'NEUTRAL';
export type SignalSource = 'AI' | 'INDICATOR' | 'MARKET' | 'NEWS' | 'SOCIAL';
export type SignalStrength = 'WEAK' | 'MODERATE' | 'STRONG' | 'VERY_STRONG';
export type SignalTimeframe = '1m' | '5m' | '15m' | '30m' | '1H' | '4H' | '1D' | '1W' | '1M';

export interface Signal {
  id: string;
  symbol: string;
  type: SignalType;
  source: SignalSource;
  strength: SignalStrength;
  confidence: number;
  entryPrice: number;
  takeProfit: number[];
  stopLoss: number;
  riskReward: number;
  timeframe: SignalTimeframe;
  indicators: SignalIndicator[];
  description: string;
  status: 'ACTIVE' | 'TRIGGERED' | 'EXPIRED' | 'INVALIDATED';
  expiresAt: Date;
  triggeredAt?: Date;
  createdAt: Date;
}

export interface SignalIndicator {
  name: string;
  value: number;
  signal: SignalType;
  weight: number;
}

export interface SignalFilter {
  symbols: string[];
  types: SignalType[];
  sources: SignalSource[];
  minConfidence: number;
  minStrength: SignalStrength;
  timeframes: SignalTimeframe[];
  status: string[];
}

export interface Alert {
  id: string;
  symbol: string;
  type: 'PRICE' | 'INDICATOR' | 'SIGNAL' | 'PATTERN' | 'NEWS';
  condition: AlertCondition;
  message: string;
  triggered: boolean;
  triggeredAt?: Date;
  createdAt: Date;
}

export interface AlertCondition {
  indicator?: string;
  operator: 'ABOVE' | 'BELOW' | 'CROSSES_ABOVE' | 'CROSSES_BELOW' | 'EQUALS';
  value: number;
  secondaryValue?: number;
}

export interface Notification {
  id: string;
  type: 'TRADE' | 'SIGNAL' | 'ALERT' | 'BOT' | 'AGENT' | 'SYSTEM';
  title: string;
  message: string;
  severity: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS';
  read: boolean;
  data?: Record<string, any>;
  createdAt: Date;
}