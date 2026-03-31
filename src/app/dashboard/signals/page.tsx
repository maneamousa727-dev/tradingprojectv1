'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Bell, Search, Filter, Plus, Trash2, Edit, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const SAMPLE_SIGNALS = [
  { id: '1', symbol: 'BTC/USDT', side: 'BUY', entry: 45000, tp: 47000, sl: 43500, confidence: 85, status: 'ACTIVE', createdAt: '2 hours ago' },
  { id: '2', symbol: 'ETH/USDT', side: 'SELL', entry: 2400, tp: 2300, sl: 2500, confidence: 72, status: 'ACTIVE', createdAt: '4 hours ago' },
  { id: '3', symbol: 'SOL/USDT', side: 'BUY', entry: 120, tp: 135, sl: 110, confidence: 90, status: 'HIT', createdAt: '1 day ago' },
  { id: '4', symbol: 'BNB/USDT', side: 'BUY', entry: 320, tp: 340, sl: 305, confidence: 65, status: 'EXPIRED', createdAt: '2 days ago' },
];

export default function SignalsPage() {
  const [signals] = useState(SAMPLE_SIGNALS);
  const [filter, setFilter] = useState('ALL');

  const statusColors = {
    ACTIVE: 'bg-green-600',
    HIT: 'bg-blue-600',
    MISSED: 'bg-red-600',
    EXPIRED: 'bg-gray-600',
  };

  const statusLabels = {
    ACTIVE: 'نشط',
    HIT: 'تم الوصول',
    MISSED: 'فشل',
    EXPIRED: 'منتهي',
  };

  const filteredSignals = filter === 'ALL' ? signals : signals.filter(s => s.status === filter);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">الإشارات والتوصيات</h1>
            <p className="text-gray-400 text-sm mt-1">تتبع الإشارات من المؤشرات والوكلاء</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus size={18} />
            إضافة تنبيه
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {['ALL', 'ACTIVE', 'HIT', 'EXPIRED'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                filter === f ? 'bg-blue-600 text-white' : 'bg-neutral-700 text-gray-400 hover:text-white'
              }`}
            >
              {f === 'ALL' ? 'الكل' : statusLabels[f as keyof typeof statusLabels]}
            </button>
          ))}
        </div>

        <div className="bg-neutral-800 rounded-lg overflow-hidden">
          <div className="grid grid-cols-7 p-3 bg-neutral-700 text-gray-400 text-sm">
            <div>الزوج</div>
            <div>الاتجاه</div>
            <div>الدخول</div>
            <div>الهدف</div>
            <div>الوقف</div>
            <div>الثقة</div>
            <div>الحالة</div>
          </div>
          
          <div className="divide-y divide-neutral-700">
            {filteredSignals.map((signal) => (
              <div key={signal.id} className="grid grid-cols-7 p-3 items-center hover:bg-neutral-750">
                <div className="text-white font-medium">{signal.symbol}</div>
                <div>
                  <span className={`px-2 py-0.5 rounded text-xs ${signal.side === 'BUY' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
                    {signal.side === 'BUY' ? 'شراء' : 'بيع'}
                  </span>
                </div>
                <div className="text-gray-300">${signal.entry.toLocaleString()}</div>
                <div className="text-green-400">${signal.tp.toLocaleString()}</div>
                <div className="text-red-400">${signal.sl.toLocaleString()}</div>
                <div>
                  <div className="w-16 h-2 bg-neutral-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${signal.confidence >= 80 ? 'bg-green-500' : signal.confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${signal.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400">{signal.confidence}%</span>
                </div>
                <div>
                  <span className={`px-2 py-0.5 rounded text-xs text-white ${statusColors[signal.status as keyof typeof statusColors]}`}>
                    {statusLabels[signal.status as keyof typeof statusLabels]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-neutral-800 rounded-lg p-4">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Bell size={18} className="text-yellow-400" />
            التنبيهات النشطة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { type: 'price', condition: 'BTC/USDT > $50,000', status: 'waiting' },
              { type: 'price', condition: 'ETH/USDT < $2,000', status: 'waiting' },
              { type: 'indicator', condition: 'RSI BTC < 30', status: 'waiting' },
            ].map((alert, i) => (
              <div key={i} className="p-3 bg-neutral-700 rounded flex items-center justify-between">
                <div>
                  <span className="text-white text-sm">{alert.condition}</span>
                  <span className="block text-xs text-gray-400">{alert.type === 'price' ? 'سعر' : 'مؤشر'}</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-1 text-gray-400 hover:text-white">
                    <Edit size={14} />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-red-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}