'use client';

import { useState } from 'react';
import { useChartStore } from '@/stores/chartStore';
import { X, TrendingUp, Activity, BarChart2, LineChart } from 'lucide-react';

const INDICATORS = [
  { name: 'MA20', type: 'moving_average', params: { period: 20 }, category: 'moving' },
  { name: 'MA50', type: 'moving_average', params: { period: 50 }, category: 'moving' },
  { name: 'MA200', type: 'moving_average', params: { period: 200 }, category: 'moving' },
  { name: 'EMA12', type: 'moving_average', params: { period: 12, type: 'ema' }, category: 'moving' },
  { name: 'RSI', type: 'momentum', params: { period: 14 }, category: 'momentum' },
  { name: 'MACD', type: 'momentum', params: { fast: 12, slow: 26, signal: 9 }, category: 'momentum' },
  { name: 'Stochastic', type: 'momentum', params: { k: 14, d: 3 }, category: 'momentum' },
  { name: 'Bollinger Bands', type: 'volatility', params: { period: 20, stdDev: 2 }, category: 'volatility' },
  { name: 'ATR', type: 'volatility', params: { period: 14 }, category: 'volatility' },
  { name: 'Volume', type: 'volume', params: {}, category: 'volume' },
];

const CATEGORIES = [
  { id: 'moving', label: 'المتوسطات المتحركة', icon: TrendingUp },
  { id: 'momentum', label: 'مؤشرات الزخم', icon: Activity },
  { id: 'volatility', label: 'مؤشرات التذبذب', icon: BarChart2 },
  { id: 'volume', label: 'الحجم', icon: BarChart2 },
];

export function IndicatorPanel() {
  const { indicators, addIndicator, removeIndicator } = useChartStore();
  const [activeCategory, setActiveCategory] = useState('moving');
  const [showPanel, setShowPanel] = useState(false);

  const handleAddIndicator = (name: string) => {
    const indicator = INDICATORS.find(i => i.name === name);
    if (indicator && !indicators.find(i => i.name === name)) {
      addIndicator({
        name: indicator.name,
        type: indicator.type as any,
        params: indicator.params,
        visible: true,
      });
    }
  };

  const filteredIndicators = INDICATORS.filter(i => i.category === activeCategory);

  return (
    <>
      <button
        onClick={() => setShowPanel(true)}
        className="flex items-center gap-2 px-3 py-1.5 bg-neutral-700 text-gray-300 rounded hover:bg-neutral-600 text-sm"
      >
        <Activity size={14} />
        المؤشرات
      </button>

      {showPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-neutral-800 rounded-lg w-[400px] max-h-[500px] overflow-hidden shadow-xl">
            <div className="flex items-center justify-between p-4 border-b border-neutral-700">
              <h3 className="text-white font-semibold">المؤشرات الفنية</h3>
              <button onClick={() => setShowPanel(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="flex border-b border-neutral-700">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-1 py-2 text-xs text-center transition-colors ${
                    activeCategory === cat.id 
                      ? 'text-blue-500 border-b-2 border-blue-500' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="p-2 max-h-[300px] overflow-y-auto">
              {filteredIndicators.map((indicator) => {
                const isActive = indicators.some(i => i.name === indicator.name);
                return (
                  <button
                    key={indicator.name}
                    onClick={() => isActive ? removeIndicator(indicator.name) : handleAddIndicator(indicator.name)}
                    className={`w-full flex items-center justify-between p-2 rounded text-sm mb-1 transition-colors ${
                      isActive ? 'bg-blue-600/20 text-blue-400' : 'text-gray-300 hover:bg-neutral-700'
                    }`}
                  >
                    <span>{indicator.name}</span>
                    {isActive && <span className="text-xs">✓</span>}
                  </button>
                );
              })}
            </div>

            {indicators.length > 0 && (
              <div className="p-4 border-t border-neutral-700">
                <h4 className="text-xs text-gray-400 mb-2">المؤشرات المضافة:</h4>
                <div className="flex flex-wrap gap-1">
                  {indicators.map((ind) => (
                    <span
                      key={ind.name}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-neutral-700 text-xs text-gray-300 rounded"
                    >
                      {ind.name}
                      <button onClick={() => removeIndicator(ind.name)} className="text-gray-500 hover:text-red-400">
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}