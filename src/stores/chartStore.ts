import { create } from 'zustand';
import { CandlestickData } from '@/types/trading';
import { ChartIndicator, DrawingTool, ChartLayout } from '@/types/chart';

interface ChartState {
  symbol: string;
  timeframe: string;
  data: CandlestickData[];
  indicators: ChartIndicator[];
  drawings: DrawingTool[];
  layouts: ChartLayout[];
  selectedLayout: string | null;
  isLoading: boolean;
  setSymbol: (symbol: string) => void;
  setTimeframe: (timeframe: string) => void;
  setData: (data: CandlestickData[]) => void;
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
  indicators: [],
  drawings: [],
  layouts: [],
  selectedLayout: null,
  isLoading: false,
  setSymbol: (symbol) => set({ symbol }),
  setTimeframe: (timeframe) => set({ timeframe }),
  setData: (data) => set({ data }),
  addIndicator: (indicator) => set((state) => ({ 
    indicators: [...state.indicators, indicator] 
  })),
  removeIndicator: (name) => set((state) => ({ 
    indicators: state.indicators.filter(i => i.name !== name) 
  })),
  updateIndicator: (name, updates) => set((state) => ({
    indicators: state.indicators.map(i => i.name === name ? { ...i, ...updates } : i)
  })),
  addDrawing: (drawing) => set((state) => ({ 
    drawings: [...state.drawings, drawing] 
  })),
  removeDrawing: (id) => set((state) => ({ 
    drawings: state.drawings.filter(d => d.id !== id) 
  })),
  updateDrawing: (id, updates) => set((state) => ({
    drawings: state.drawings.map(d => d.id === id ? { ...d, ...updates } : d)
  })),
  saveLayout: (layout) => set((state) => ({ 
    layouts: [...state.layouts, layout] 
  })),
  setSelectedLayout: (selectedLayout) => set({ selectedLayout }),
  setLoading: (isLoading) => set({ isLoading }),
}));