import { create } from 'zustand';
import { CandleData, Timeframe } from '@/types/trading';
import { ChartIndicator, DrawingTool, ChartLayout } from '@/types/chart';

interface ChartState {
  symbol: string;
  timeframe: Timeframe;
  data: CandleData[];
  indicators: ChartIndicator[];
  drawings: DrawingTool[];
  layouts: ChartLayout[];
  selectedLayout: string | null;
  isLoading: boolean;
  setSymbol: (symbol: string) => void;
  setTimeframe: (timeframe: Timeframe) => void;
  setData: (data: CandleData[]) => void;
  addIndicator: (indicator: ChartIndicator) => void;
  removeIndicator: (name: string) => void;
  updateIndicator: (name: string, updates: Partial<ChartIndicator>) => void;
  addDrawing: (drawing: DrawingTool) => void;
  removeDrawing: (id: string) => void;
  updateDrawing: (id: string, updates: Partial<DrawingTool>) => void;
  saveLayout: (layout: ChartLayout) => void;
  setSelectedLayout: (id: string | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useChartStore = create<ChartState>((set) => ({
  symbol: 'BTC/USDT',
  timeframe: '1H',
  data: [],
  indicators: [
    { name: 'MA20', type: 'moving_average', params: { period: 20 }, visible: true, color: '#F59E0B' },
    { name: 'MA50', type: 'moving_average', params: { period: 50 }, visible: true, color: '#3B82F6' },
    { name: 'MA200', type: 'moving_average', params: { period: 200 }, visible: false, color: '#8B5CF6' },
  ],
  drawings: [],
  layouts: [],
  selectedLayout: null,
  isLoading: false,
  setSymbol: (symbol) => set({ symbol }),
  setTimeframe: (timeframe) => set({ timeframe }),
  setData: (data) => set({ data }),
  addIndicator: (indicator) => set((state) => ({ indicators: [...state.indicators, indicator] })),
  removeIndicator: (name) => set((state) => ({ indicators: state.indicators.filter(i => i.name !== name) })),
  updateIndicator: (name, updates) => set((state) => ({
    indicators: state.indicators.map(i => i.name === name ? { ...i, ...updates } : i)
  })),
  addDrawing: (drawing) => set((state) => ({ drawings: [...state.drawings, drawing] })),
  removeDrawing: (id) => set((state) => ({ drawings: state.drawings.filter(d => d.id !== id) })),
  updateDrawing: (id, updates) => set((state) => ({
    drawings: state.drawings.map(d => d.id === id ? { ...d, ...updates } : d)
  })),
  saveLayout: (layout) => set((state) => ({ layouts: [...state.layouts, layout] })),
  setSelectedLayout: (selectedLayout) => set({ selectedLayout }),
  setLoading: (isLoading) => set({ isLoading }),
}));