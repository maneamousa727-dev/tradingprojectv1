'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { TradingChart } from '@/components/charts/TradingChart';
import { ChartToolbar } from '@/components/charts/ChartToolbar';
import { IndicatorPanel } from '@/components/charts/IndicatorPanel';
import { OrderPanel } from '@/components/trading/OrderPanel';
import { PositionList } from '@/components/trading/PositionList';
import { useChartStore } from '@/stores/chartStore';
import { useEffect } from 'react';

const SAMPLE_DATA = [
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
];

export default function TradingPage() {
  const { setData } = useChartStore();

  useEffect(() => {
    setData(SAMPLE_DATA as any);
  }, [setData]);

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-120px)] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">التداول</h1>
          <div className="flex items-center gap-3">
            <IndicatorPanel />
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 min-h-0">
          <div className="lg:col-span-3 bg-neutral-800 rounded-lg overflow-hidden flex flex-col">
            <ChartToolbar />
            <div className="flex-1 min-h-0">
              <TradingChart />
            </div>
          </div>

          <div className="space-y-4 overflow-y-auto">
            <OrderPanel />
            <PositionList />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}