'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { TradingChart } from '@/components/charts/TradingChart';
import { ChartToolbar } from '@/components/charts/ChartToolbar';
import { IndicatorPanel } from '@/components/charts/IndicatorPanel';
import { useChartStore } from '@/stores/chartStore';
import { useEffect } from 'react';
import { Save, Download, Layers, Move } from 'lucide-react';

const CHART_DATA = [
  { time: 1709232000, open: 42500, high: 42800, low: 42200, close: 42600, volume: 1500 },
  { time: 1709235600, open: 42600, high: 43200, low: 42500, close: 43000, volume: 1800 },
  { time: 1709239200, open: 43000, high: 43500, low: 42800, close: 43200, volume: 2000 },
  { time: 1709242800, open: 43200, high: 43800, low: 43000, close: 43500, volume: 2200 },
  { time: 1709246400, open: 43500, high: 44000, low: 43300, close: 43800, volume: 2500 },
  { time: 1709250000, open: 43800, high: 44200, low: 43600, close: 44000, volume: 2100 },
  { time: 1709253600, open: 44000, high: 44500, low: 43800, close: 44200, volume: 2300 },
  { time: 1709257200, open: 44200, high: 44800, low: 44100, close: 44500, volume: 2600 },
  { time: 1709260800, open: 44500, high: 45000, low: 44300, close: 44800, volume: 2800 },
  { time: 1709264400, open: 44800, high: 45200, low: 44600, close: 45000, volume: 2400 },
  { time: 1709268000, open: 45000, high: 45500, low: 44800, close: 45200, volume: 2700 },
  { time: 1709271600, open: 45200, high: 45800, low: 45000, close: 45500, volume: 3000 },
  { time: 1709275200, open: 45500, high: 46000, low: 45300, close: 45800, volume: 3100 },
  { time: 1709278800, open: 45800, high: 46200, low: 45600, close: 46000, volume: 2800 },
  { time: 1709282400, open: 46000, high: 46500, low: 45800, close: 46200, volume: 3200 },
  { time: 1709286000, open: 46200, high: 46800, low: 46000, close: 46500, volume: 3400 },
  { time: 1709289600, open: 46500, high: 47000, low: 46300, close: 46800, volume: 3100 },
  { time: 1709293200, open: 46800, high: 47200, low: 46600, close: 47000, volume: 3300 },
  { time: 1709296800, open: 47000, high: 47500, low: 46800, close: 47200, volume: 3500 },
  { time: 1709300400, open: 47200, high: 47800, low: 47000, close: 47500, volume: 3600 },
];

export default function ChartsPage() {
  const { setData } = useChartStore();

  useEffect(() => {
    setData(CHART_DATA as any);
  }, [setData]);

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-120px)] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">الشارت التحليلي</h1>
            <p className="text-gray-400 text-sm">أدوات رسم متقدمة مشابهة لـ TradingView</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-neutral-700 text-gray-300 rounded hover:bg-neutral-600 text-sm">
              <Layers size={16} />
              التصاميم
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-neutral-700 text-gray-300 rounded hover:bg-neutral-600 text-sm">
              <Save size={16} />
              حفظ
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-neutral-700 text-gray-300 rounded hover:bg-neutral-600 text-sm">
              <Download size={16} />
              تصدير
            </button>
            <IndicatorPanel />
          </div>
        </div>

        <div className="flex-1 bg-neutral-800 rounded-lg overflow-hidden">
          <ChartToolbar />
          <div className="h-[calc(100%-40px)]">
            <TradingChart />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-neutral-800 rounded-lg p-4">
            <h3 className="text-gray-400 text-sm mb-2">أدوات الرسم</h3>
            <div className="flex gap-2">
              {['خط', 'قناة', 'فيبوناتشي', 'مستطيل', 'نص'].map((tool, i) => (
                <button key={i} className="px-3 py-1.5 bg-neutral-700 text-gray-300 rounded text-xs hover:bg-neutral-600">
                  {tool}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-neutral-800 rounded-lg p-4">
            <h3 className="text-gray-400 text-sm mb-2">الإطارات الزمنية</h3>
            <div className="flex gap-2 flex-wrap">
              {['1m', '5m', '15m', '30m', '1H', '4H', '1D', '1W'].map((tf, i) => (
                <button key={i} className="px-2 py-1 bg-neutral-700 text-gray-300 rounded text-xs hover:bg-neutral-600">
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-neutral-800 rounded-lg p-4">
            <h3 className="text-gray-400 text-sm mb-2">المؤشرات المضافة</h3>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs">MA20</span>
              <span className="px-2 py-1 bg-purple-600/20 text-purple-400 rounded text-xs">RSI</span>
            </div>
          </div>
          <div className="bg-neutral-800 rounded-lg p-4">
            <h3 className="text-gray-400 text-sm mb-2">الإحصائيات</h3>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">أعلى: <span className="text-white">$47,800</span></span>
              <span className="text-gray-500">أدنى: <span className="text-white">$42,200</span></span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}