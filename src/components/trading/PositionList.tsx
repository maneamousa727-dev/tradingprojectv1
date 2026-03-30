'use client';

import { useTradingStore } from '@/stores/tradingStore';
import { TrendingUp, TrendingDown, Clock, X, ExternalLink } from 'lucide-react';

export function PositionList() {
  const { positions } = useTradingStore();

  if (positions.length === 0) {
    return (
      <div className="bg-neutral-800 rounded-lg p-8 text-center">
        <p className="text-gray-400">لا توجد مراكز مفتوحة</p>
        <p className="text-gray-500 text-sm mt-2">ابدأ التداول لفتح مركز جديد</p>
      </div>
    );
  }

  return (
    <div className="bg-neutral-800 rounded-lg overflow-hidden">
      <div className="p-3 border-b border-neutral-700 flex justify-between items-center">
        <h3 className="text-white font-medium">المراكز المفتوحة ({positions.length})</h3>
      </div>
      
      <div className="divide-y divide-neutral-700">
        {positions.map((position) => (
          <div key={position.id} className="p-4 hover:bg-neutral-750 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 text-xs rounded ${
                  position.side === 'LONG' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
                }`}>
                  {position.side === 'LONG' ? 'Long' : 'Short'}
                </span>
                <span className="text-white font-medium">{position.symbol}</span>
              </div>
              <button className="text-gray-400 hover:text-white p-1">
                <X size={16} />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500 block">الدخول</span>
                <span className="text-white">${position.entryPrice.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-gray-500 block">الحالي</span>
                <span className="text-white">${position.currentPrice.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-gray-500 block">الكمية</span>
                <span className="text-white">{position.amount}</span>
              </div>
              <div>
                <span className="text-gray-500 block">الربح/الخسارة</span>
                <span className={`font-medium ${position.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {position.unrealizedPnl >= 0 ? '+' : ''}${position.unrealizedPnl.toFixed(2)}
                </span>
              </div>
            </div>

            {(position.stopLoss || position.takeProfit) && (
              <div className="mt-2 flex gap-4 text-xs text-gray-500">
                {position.stopLoss && (
                  <span>SL: ${position.stopLoss.toFixed(2)}</span>
                )}
                {position.takeProfit && (
                  <span>TP: ${position.takeProfit.toFixed(2)}</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}