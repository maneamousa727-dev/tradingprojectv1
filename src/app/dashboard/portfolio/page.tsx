'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useTradingStore } from '@/stores/tradingStore';
import { Wallet, TrendingUp, TrendingDown, PieChart, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function PortfolioPage() {
  const { mode, positions } = useTradingStore();

  const demoBalance = 10000;
  const realBalance = 5000;

  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
  const totalInvested = positions.reduce((sum, p) => sum + (p.amount * p.entryPrice), 0);
  const currentValue = totalInvested + totalPnL;

  const assets = [
    { symbol: 'BTC', name: 'Bitcoin', amount: 0.05, value: 2250, allocation: 45 },
    { symbol: 'ETH', name: 'Ethereum', amount: 1.2, value: 1800, allocation: 36 },
    { symbol: 'SOL', name: 'Solana', amount: 15, value: 900, allocation: 18 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">المحفظة</h1>
          <span className={`px-3 py-1 rounded text-sm ${mode === 'DEMO' ? 'bg-orange-600' : 'bg-green-600'} text-white`}>
            {mode === 'DEMO' ? 'حساب تجريبي' : 'حساب حقيقي'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">إجمالي الرصيد</span>
              <Wallet size={20} className="text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-white">
              ${(mode === 'DEMO' ? demoBalance : realBalance).toLocaleString()}
            </p>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">القيمة الحالية</span>
              <BarChart3 size={20} className="text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-white">
              ${currentValue.toLocaleString()}
            </p>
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
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">العائد</span>
              <PieChart size={20} className="text-yellow-400" />
            </div>
            <p className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalPnL >= 0 ? '+' : ''}{((totalPnL / (mode === 'DEMO' ? demoBalance : realBalance)) * 100).toFixed(2)}%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-neutral-800 rounded-lg p-4">
            <h2 className="text-white font-semibold mb-4">توزيع الأصول</h2>
            <div className="space-y-4">
              {assets.map((asset) => (
                <div key={asset.symbol} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {asset.symbol.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white font-medium">{asset.name}</span>
                      <span className="text-gray-400">${asset.value.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-neutral-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${asset.allocation}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">{asset.allocation}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <h2 className="text-white font-semibold mb-4">سجل المعاملات</h2>
            <div className="space-y-3">
              {[
                { type: 'buy', asset: 'BTC', amount: 0.01, price: 45000, total: 450, time: '2 ساعة ago' },
                { type: 'sell', asset: 'ETH', amount: 0.5, price: 2400, total: 1200, time: '5 ساعة ago' },
                { type: 'buy', asset: 'SOL', amount: 10, price: 120, total: 1200, time: '1 يوم ago' },
              ].map((tx, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-neutral-700 rounded">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded ${tx.type === 'buy' ? 'bg-green-600/20' : 'bg-red-600/20'}`}>
                      {tx.type === 'buy' ? (
                        <ArrowUpRight size={16} className="text-green-400" />
                      ) : (
                        <ArrowDownRight size={16} className="text-red-400" />
                      )}
                    </div>
                    <div>
                      <span className="text-white font-medium">{tx.type === 'buy' ? 'شراء' : 'بيع'} {tx.asset}</span>
                      <span className="block text-xs text-gray-400">{tx.amount} × ${tx.price.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-medium">${tx.total.toLocaleString()}</span>
                    <span className="block text-xs text-gray-400">{tx.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}