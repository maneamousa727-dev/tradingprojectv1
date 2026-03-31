export type IndicatorType = 'moving_average' | 'momentum' | 'volatility' | 'volume' | 'custom' | 'oscillator';
export type DrawingType = 'trendline' | 'channel' | 'fibonacci' | 'rectangle' | 'text' | 'horizontal_line' | 'horizontal_ray' | 'parallel_channel' | 'pitchfork' | 'gann_fan';

export interface ChartIndicator {
  name: string;
  type: IndicatorType;
  params: Record<string, any>;
  visible: boolean;
  color?: string;
  settings?: Record<string, any>;
}

export interface DrawingTool {
  id: string;
  type: DrawingType;
  points: { time: number; price: number }[];
  color: string;
  lineWidth: number;
  fillColor?: string;
  label?: string;
}

export interface ChartLayout {
  id: string;
  name: string;
  description: string;
  indicators: ChartIndicator[];
  drawings: DrawingTool[];
  timeframe: string;
  symbol: string;
  isDefault: boolean;
  createdAt: Date;
}

export interface ChartConfig {
  symbol: string;
  timeframe: string;
  chartType: 'candlestick' | 'line' | 'area' | 'bar' | 'heikin_ashi';
  showVolume: boolean;
  showGrid: boolean;
  showCrosshair: boolean;
  showOrderBook: boolean;
  showTrades: boolean;
  candleUpColor: string;
  candleDownColor: string;
  bgColor: string;
  textColor: string;
}