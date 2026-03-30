export interface ChartIndicator {
  name: string;
  type: 'moving_average' | 'momentum' | 'volatility' | 'volume' | 'custom';
  params: Record<string, any>;
  visible: boolean;
}

export interface DrawingTool {
  id: string;
  type: 'trendline' | 'channel' | 'fibonacci' | 'rectangle' | 'text' | 'horizontal_line';
  points: { time: number; price: number }[];
  color: string;
  lineWidth: number;
}

export interface ChartLayout {
  id: string;
  name: string;
  indicators: ChartIndicator[];
  drawings: DrawingTool[];
  timeframe: string;
  symbol: string;
}

export interface TradingViewSymbol {
  symbol: string;
  name: string;
  description: string;
  type: string;
  exchange: string;
  currency_code: string;
}