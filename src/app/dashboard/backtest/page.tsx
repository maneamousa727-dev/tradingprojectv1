'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Play, Settings, Download, FileText, TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';
import { useState } from 'react';

export default function BacktestPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<any>(null);

  const runBacktest = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setResults({
        totalTrades: 156,
        profitFactor: 2.4,
        maxDrawdown: -12.5,
        winRate: 68,
        totalProfit: 3450,
        avgProfit: 45.2,
        avgLoss: -18.5,
        bestTrade: 320,
        worstTrade: -85,
        sharpeRatio: 1.8,
      });
    }, 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">الاختبار التاريخي (Backtest)</h1>
            <p className="text-gray-400 text-sm mt-1">اختبر استراتيجياتك على بيانات تاريخية حقيقية</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-neutral-800 rounded-lg p-4">
              <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Settings size={18} className="text-blue-400" />
                إعدادات الاختبار
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">زوج التداول</label>
                  <select className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none">
                    <option>BTC/USDT</option>
                    <option>ETH/USDT</option>
                    <option>SOL/USDT</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">الإطار الزمني</label>
                  <select className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none">
                    <option>1H</option>
                    <option>4H</option>
                    <option>1D</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">الفترة</label>
                  <select className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none">
                    <option>آخر 3 أشهر</option>
                    <option>آخر 6 أشهر</option>
                    <option>آخر سنة</option>
                    <option>سنتان</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">رأس المال</label>
                  <input type="number" defaultValue="10000" className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none" />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">حجم المركز</label>
                  <input type="number" defaultValue="10" className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none" />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">الاستراتيجية</label>
                  <select className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none">
                    <option>RSI Oversold/Overbought</option>
                    <option>MA Crossover</option>
                    <option>MACD Signal</option>
                    <option>Bollinger Bands</option>
                  </select>
                </div>

                <button 
                  onClick={runBacktest}
                  disabled={isRunning}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                >
                  {isRunning ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      جاري التشغيل...
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      تشغيل الاختبار
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {results ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-neutral-800 rounded-lg p-4">
                    <span className="text-gray-400 text-sm block">إجمالي الصفقات</span>
                    <span className="text-2xl font-bold text-white">{results.totalTrades}</span>
                  </div>
                  <div className="bg-neutral-800 rounded-lg p-4">
                    <span className="text-gray-400 text-sm block">نسبة النجاح</span>
                    <span className="text-2xl font-bold text-green-400">{results.winRate}%</span>
                  </div>
                  <div className="bg-neutral-800 rounded-lg p-4">
                    <span className="text-gray-400 text-sm block">معامل الربح</span>
                    <span className="text-2xl font-bold text-blue-400">{results.profitFactor}</span>
                  </div>
                  <div className="bg-neutral-800 rounded-lg p-4">
                    <span className="text-gray-400 text-sm block">أكبر تراجع</span>
                    <span className="text-2xl font-bold text-red-400">{results.maxDrawdown}%</span>
                  </div>
                </div>

                <div className="bg-neutral-800 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-4">ملخص الأداء</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3 bg-neutral-700 rounded">
                      <span className="text-gray-400 text-xs block">إجمالي الربح</span>
                      <span className="text-lg font-bold text-green-400">+${results.totalProfit}</span>
                    </div>
                    <div className="p-3 bg-neutral-700 rounded">
                      <span className="text-gray-400 text-xs block">متوسط الصفقة</span>
                      <span className="text-lg font-bold text-green-400">+${results.avgProfit}</span>
                    </div>
                    <div className="p-3 bg-neutral-700 rounded">
                      <span className="text-gray-400 text-xs block">أفضل صفقة</span>
                      <span className="text-lg font-bold text-green-400">+${results.bestTrade}</span>
                    </div>
                    <div className="p-3 bg-neutral-700 rounded">
                      <span className="text-gray-400 text-xs block">أسوأ صفقة</span>
                      <span className="text-lg font-bold text-red-400">-${Math.abs(results.worstTrade)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">رسوم الأداء</h3>
                    <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm">
                      <Download size={16} />
                      تصدير
                    </button>
                  </div>
                  <div className="h-48 bg-neutral-700 rounded flex items-center justify-center">
                    <BarChart2 size={48} className="text-gray-600" />
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-neutral-800 rounded-lg p-12 text-center">
                <TrendingUp size={48} className="text-gray-600 mx-auto mb-4" />
                <h3 className="text-white font-medium mb-2">لم يتم تشغيل الاختبار بعد</h3>
                <p className="text-gray-400 text-sm">اختر الإعدادات واضغط تشغيل لبدء الاختبار التاريخي</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}