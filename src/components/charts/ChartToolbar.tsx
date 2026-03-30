'use client';

import { useState } from 'react';
import { useChartStore } from '@/stores/chartStore';
import { 
  LineChart, 
  BarChart3, 
  TrendingUp, 
  Activity, 
  Settings, 
  ZoomIn, 
  ZoomOut,
  Move,
  MousePointer2
} from 'lucide-react';

const TIMEFRAMES = [
  { label: '1m', value: '1m' },
  { label: '5m', value: '5m' },
  { label: '15m', value: '15m' },
  { label: '30m', value: '30m' },
  { label: '1H', value: '1H' },
  { label: '4H', value: '4H' },
  { label: '1D', value: '1D' },
  { label: '1W', value: '1W' },
];

const CHART_TYPES = [
  { icon: LineChart, value: 'candlestick', label: 'شموع' },
  { icon: BarChart3, value: 'bar', label: 'أعمدة' },
  { icon: TrendingUp, value: 'line', label: 'خط' },
  { icon: Activity, value: 'area', label: 'منطقة' },
];

export function ChartToolbar() {
  const { symbol, timeframe, setTimeframe, setSymbol } = useChartStore();
  const [showSettings, setShowSettings] = useState(false);

  const popularPairs = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'XRP/USDT'];

  return (
    <div className="flex items-center justify-between p-2 bg-neutral-800 border-b border-neutral-700">
      <div className="flex items-center gap-4">
        <select 
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          className="bg-neutral-700 text-white px-3 py-1.5 rounded border-none text-sm focus:ring-2 focus:ring-blue-500"
        >
          {popularPairs.map(pair => (
            <option key={pair} value={pair}>{pair}</option>
          ))}
        </select>

        <div className="flex items-center gap-1 bg-neutral-700 rounded p-0.5">
          {CHART_TYPES.map((type) => (
            <button
              key={type.value}
              className="p-1.5 hover:bg-neutral-600 rounded text-gray-400 hover:text-white transition-colors"
              title={type.label}
            >
              <type.icon size={16} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                timeframe === tf.value 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-neutral-700'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="تكبير">
          <ZoomIn size={16} />
        </button>
        <button className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="تصغير">
          <ZoomOut size={16} />
        </button>
        <button className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="إعادة تعيين">
          <Move size={16} />
        </button>
        <button className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="أدوات الرسم">
          <MousePointer2 size={16} />
        </button>
        <button 
          className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" 
          title="الإعدادات"
          onClick={() => setShowSettings(!showSettings)}
        >
          <Settings size={16} />
        </button>
      </div>
    </div>
  );
}