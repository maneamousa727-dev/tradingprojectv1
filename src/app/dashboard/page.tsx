'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useTradingStore } from '@/stores/tradingStore';
import { useBotsStore } from '@/stores/botsStore';
import { TrendingUp, TrendingDown, Wallet, Bot, Activity, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { mode, positions, trades } = useTradingStore();
  const { bots } = useBotsStore();

  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
  const activeBots = bots.filter(b => b.status === 'RUNNING').length;
  const closedTrades = trades.filter(t => t.status === 'CLOSED').length;

  const demoBalance = 10000;
  const realBalance = 5000;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">لوحة التحكم</h1>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">الحالة:</span>
            <span className={`px-3 py-1 rounded text-sm ${mode === 'DEMO' ? 'bg-orange-600' : 'bg-green-600'} text-white`}>
              {mode === 'DEMO' ? 'التداول التجريبي' : 'التداول الحقيقي'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">الرصيد</span>
              <Wallet size={20} className="text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-white">
              ${(mode === 'DEMO' ? demoBalance : realBalance).toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 mt-1">{mode === 'DEMO' ? 'رصيد تجريبي' : 'رصيد حقيقي'}</p>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">الأرباح والخسائر</span>
              {totalPnL >= 0 ? (
                <TrendingUp size={20} className="text-green-400" />
              ) : (
                <TrendingDown size={20} className="text-red-400" />
              )}
            </div>
            <p className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalPnL >= 0 ? '+' : ''}${totalPnL.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 mt-1">المراكز المفتوحة</p>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">البوتات النشطة</span>
              <Bot size={20} className="text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-white">{activeBots}</p>
            <p className="text-xs text-gray-500 mt-1">{bots.length} إجمالي البوتات</p>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">الصفقات المغلقة</span>
              <Activity size={20} className="text-yellow-400" />
            </div>
            <p className="text-2xl font-bold text-white">{closedTrades}</p>
            <p className="text-xs text-gray-500 mt-1">إجمالي الصفقات</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">المراكز المفتوحة</h2>
              <Link href="/dashboard/trading" className="text-blue-400 text-sm hover:underline">
                عرض الكل
              </Link>
            </div>
            {positions.length === 0 ? (
              <p className="text-gray-400 text-center py-8">لا توجد مراكز مفتوحة</p>
            ) : (
              <div className="space-y-3">
                {positions.slice(0, 3).map(pos => (
                  <div key={pos.id} className="flex items-center justify-between p-3 bg-neutral-700 rounded">
                    <div>
                      <span className="text-white font-medium">{pos.symbol}</span>
                      <span className={`block text-sm ${pos.side === 'LONG' ? 'text-green-400' : 'text-red-400'}`}>
                        {pos.side === 'LONG' ? 'Long' : 'Short'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className={`font-medium ${pos.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pos.unrealizedPnl >= 0 ? '+' : ''}${pos.unrealizedPnl.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">البوتات</h2>
              <Link href="/dashboard/bots" className="text-blue-400 text-sm hover:underline">
                عرض الكل
              </Link>
            </div>
            {bots.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-4">لا توجد بوتات</p>
                <Link href="/dashboard/bots" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  إنشاء بوت جديد
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {bots.slice(0, 3).map(bot => (
                  <div key={bot.id} className="flex items-center justify-between p-3 bg-neutral-700 rounded">
                    <div>
                      <span className="text-white font-medium">{bot.name}</span>
                      <span className="block text-sm text-gray-400">{bot.symbol}</span>
                    </div>
                    <div className="text-right">
                      <span className={`font-medium ${bot.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {bot.totalProfit >= 0 ? '+' : ''}${bot.totalProfit.toFixed(2)}
                      </span>
                      <span className={`block text-xs ${
                        bot.status === 'RUNNING' ? 'text-green-400' : 
                        bot.status === 'PAUSED' ? 'text-yellow-400' : 'text-gray-400'
                      }`}>
                        {bot.status === 'RUNNING' ? 'قيد التشغيل' : 
                         bot.status === 'PAUSED' ? 'متوقف' : 'متوقف'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-neutral-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">إدارة المخاطر</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-neutral-700 rounded p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 size={18} className="text-blue-400" />
                <span className="text-gray-400 text-sm">حجم المركز</span>
              </div>
              <p className="text-white font-medium">10% من رأس المال</p>
              <p className="text-xs text-gray-500">الحد الأقصى</p>
            </div>
            <div className="bg-neutral-700 rounded p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 size={18} className="text-red-400" />
                <span className="text-gray-400 text-sm">وقف الخسارة</span>
              </div>
              <p className="text-white font-medium">2% من رأس المال</p>
              <p className="text-xs text-gray-500">الحد الأقصى</p>
            </div>
            <div className="bg-neutral-700 rounded p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 size={18} className="text-green-400" />
                <span className="text-gray-400 text-sm">جني الأرباح</span>
              </div>
              <p className="text-white font-medium">3:1 ربح/خسارة</p>
              <p className="text-xs text-gray-500">نسبة المخاطر</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}