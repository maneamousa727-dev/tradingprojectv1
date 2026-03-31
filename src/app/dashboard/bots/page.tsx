'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BotCard } from '@/components/bots/BotCard';
import { useBotsStore } from '@/stores/botsStore';
import { Plus, Bot, Filter, Search, Download, Upload } from 'lucide-react';
import { useState } from 'react';
import { BotType } from '@/types/bots';

const SAMPLE_BOTS = [
  {
    id: '1',
    name: 'DCA BTC Strategy',
    type: 'DCA' as BotType,
    status: 'RUNNING' as const,
    symbol: 'BTC/USDT',
    direction: 'LONG' as const,
    baseOrderSize: 100,
    safetyOrderSize: 50,
    maxSafetyOrders: 5,
    priceDeviation: 1,
    takeProfitPercent: 1,
    stopLossPercent: 5,
    totalInvested: 450,
    totalProfit: 125.50,
    dealsCount: 15,
    winRate: 68,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Grid ETH Trading',
    type: 'GRID' as BotType,
    status: 'PAUSED' as const,
    symbol: 'ETH/USDT',
    direction: 'LONG' as const,
    baseOrderSize: 200,
    safetyOrderSize: 100,
    maxSafetyOrders: 10,
    priceDeviation: 0.5,
    takeProfitPercent: 0.5,
    stopLossPercent: 3,
    totalInvested: 800,
    totalProfit: 45.20,
    dealsCount: 32,
    winRate: 75,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'AI Signal Trader',
    type: 'AI' as BotType,
    status: 'RUNNING' as const,
    symbol: 'SOL/USDT',
    direction: 'LONG' as const,
    baseOrderSize: 150,
    safetyOrderSize: 75,
    maxSafetyOrders: 3,
    priceDeviation: 2,
    takeProfitPercent: 2,
    stopLossPercent: 4,
    totalInvested: 300,
    totalProfit: 89.00,
    dealsCount: 8,
    winRate: 72,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Signal Follower',
    type: 'SIGNAL' as BotType,
    status: 'STOPPED' as const,
    symbol: 'BNB/USDT',
    direction: 'SHORT' as const,
    baseOrderSize: 100,
    safetyOrderSize: 50,
    maxSafetyOrders: 5,
    priceDeviation: 1.5,
    takeProfitPercent: 1.5,
    stopLossPercent: 6,
    totalInvested: 200,
    totalProfit: -15.30,
    dealsCount: 5,
    winRate: 40,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function BotsPage() {
  const { bots, setBots, removeBot } = useBotsStore();
  const [filter, setFilter] = useState<'ALL' | 'RUNNING' | 'PAUSED' | 'STOPPED'>('ALL');
  const [search, setSearch] = useState('');

  const allBots = bots.length > 0 ? bots : SAMPLE_BOTS;

  const filteredBots = allBots.filter(bot => {
    if (filter !== 'ALL' && bot.status !== filter) return false;
    if (search && !bot.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">البوتات</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus size={18} />
            إنشاء بوت جديد
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 bg-neutral-800 rounded-lg p-1">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                filter === 'ALL' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              الكل ({allBots.length})
            </button>
            <button
              onClick={() => setFilter('RUNNING')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                filter === 'RUNNING' ? 'bg-green-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              نشط ({allBots.filter(b => b.status === 'RUNNING').length})
            </button>
            <button
              onClick={() => setFilter('PAUSED')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                filter === 'PAUSED' ? 'bg-yellow-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              متوقف ({allBots.filter(b => b.status === 'PAUSED').length})
            </button>
            <button
              onClick={() => setFilter('STOPPED')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                filter === 'STOPPED' ? 'bg-gray-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              متوقف تماماً ({allBots.filter(b => b.status === 'STOPPED').length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="البحث..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-neutral-800 text-white rounded-lg pl-9 pr-3 py-2 text-sm border-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button className="p-2 bg-neutral-800 text-gray-400 hover:text-white rounded-lg">
              <Download size={18} />
            </button>
            <button className="p-2 bg-neutral-800 text-gray-400 hover:text-white rounded-lg">
              <Upload size={18} />
            </button>
          </div>
        </div>

        {filteredBots.length === 0 ? (
          <div className="bg-neutral-800 rounded-lg p-12 text-center">
            <Bot size={48} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-white font-medium mb-2">لا توجد بوتات</h3>
            <p className="text-gray-400 mb-4">أنشئ بوت جديد للبدء في التداول الآلي</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              إنشاء بوت جديد
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredBots.map(bot => (
              <BotCard 
                key={bot.id} 
                bot={bot} 
                onDelete={(id) => removeBot(id)}
              />
            ))}
          </div>
        )}

        <div className="bg-neutral-800 rounded-lg p-4">
          <h2 className="text-white font-semibold mb-4">قوالب البوتات</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'DCA كلاسيكي', type: 'DCA', icon: '📊' },
              { name: 'DCA عدواني', type: 'DCA', icon: '🔥' },
              { name: 'Grid كلاسيكي', type: 'GRID', icon: '📈' },
              { name: 'Grid Nano', type: 'GRID', icon: '🎯' },
              { name: 'AI ذكي', type: 'AI', icon: '🧠' },
              { name: 'إشارات', type: 'SIGNAL', icon: '📡' },
              { name: 'Futures', type: 'DCA', icon: '⚡' },
              { name: 'Hedge', type: 'GRID', icon: '🛡️' },
            ].map((template, i) => (
              <button
                key={i}
                className="p-4 bg-neutral-700 rounded-lg hover:bg-neutral-600 transition-colors text-left"
              >
                <span className="text-2xl mb-2 block">{template.icon}</span>
                <span className="text-white text-sm">{template.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}