'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { TraderCard } from '@/components/copy/TraderCard';
import { CopiedTrader } from '@/types/copy';
import { Search, Filter, Star, TrendingUp, Users, Copy, Award } from 'lucide-react';
import { useState } from 'react';

const SAMPLE_TRADERS: CopiedTrader[] = [
  {
    id: '1',
    name: 'CryptoMaster99',
    description: 'متداول محترف متخصص في التداول السريع على العملات الرقمية الكبرى',
    returnRate: 45,
    winRate: 72,
    totalTrades: 450,
    followers: 2500,
    monthlyFee: 29,
    isVerified: true,
    pairs: ['BTC', 'ETH', 'SOL'],
    tradingStyle: 'SCALPING',
    lastTradeAt: new Date(),
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'AlgoTraderPro',
    description: 'تطبيق استراتيجيات ذكية باستخدام الذكاء الاصطناعي',
    returnRate: 32,
    winRate: 65,
    totalTrades: 1200,
    followers: 1800,
    monthlyFee: 19,
    isVerified: true,
    pairs: ['BTC', 'ETH', 'BNB'],
    tradingStyle: 'GRID',
    lastTradeAt: new Date(),
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'TrendFollower',
    description: 'اتباع الاتجاه مع إدارة مخاطر صارمة',
    returnRate: 28,
    winRate: 58,
    totalTrades: 890,
    followers: 1200,
    monthlyFee: 15,
    isVerified: false,
    pairs: ['ETH', 'SOL', 'XRP'],
    tradingStyle: 'SWING',
    lastTradeAt: new Date(),
    createdAt: new Date(),
  },
  {
    id: '4',
    name: 'DCA Expert',
    description: 'استراتيجية DCA على المدى الطويل مع عوائد مستقرة',
    returnRate: 22,
    winRate: 85,
    totalTrades: 2500,
    followers: 3500,
    monthlyFee: 9,
    isVerified: true,
    pairs: ['BTC', 'ETH'],
    tradingStyle: 'DCA',
    lastTradeAt: new Date(),
    createdAt: new Date(),
  },
  {
    id: '5',
    name: 'GridMaster',
    description: 'تداول الشبكة للاستفادة من التذبذب العرضي',
    returnRate: 35,
    winRate: 70,
    totalTrades: 1500,
    followers: 900,
    monthlyFee: 25,
    isVerified: true,
    pairs: ['BNB', 'SOL', 'MATIC'],
    tradingStyle: 'GRID',
    lastTradeAt: new Date(),
    createdAt: new Date(),
  },
  {
    id: '6',
    name: 'SwingKing',
    description: 'تداول يومي على timeframe كبير',
    returnRate: 18,
    winRate: 55,
    totalTrades: 320,
    followers: 600,
    monthlyFee: 12,
    isVerified: false,
    pairs: ['BTC', 'ETH'],
    tradingStyle: 'SWING',
    lastTradeAt: new Date(),
    createdAt: new Date(),
  },
];

export default function CopyTradingPage() {
  const [traders] = useState<CopiedTrader[]>(SAMPLE_TRADERS);
  const [following, setFollowing] = useState<string[]>(['2']);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'profit' | 'followers' | 'winRate'>('profit');
  const [filterStyle, setFilterStyle] = useState<string>('ALL');

  const filteredTraders = traders
    .filter(t => {
      if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterStyle !== 'ALL' && t.tradingStyle !== filterStyle) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'profit') return b.returnRate - a.returnRate;
      if (sortBy === 'followers') return b.followers - a.followers;
      return b.winRate - a.winRate;
    });

  const handleFollow = (traderId: string) => {
    setFollowing([...following, traderId]);
  };

  const handleUnfollow = (traderId: string) => {
    setFollowing(following.filter(id => id !== traderId));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">النسخ والتداول الاجتماعي</h1>
            <p className="text-gray-400 mt-1">اتبع المتداولين الناجحين ونسخ صفقاتهم تلقائياً</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm">{following.length} متداول تتابعهم</span>
          </div>
        </div>

        {following.length > 0 && (
          <div className="bg-neutral-800 rounded-lg p-4">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Users size={18} className="text-blue-400" />
              المتداولون الذين تتابعهم
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {traders.filter(t => following.includes(t.id)).slice(0, 3).map(trader => (
                <div key={trader.id} className="p-3 bg-neutral-700 rounded-lg flex items-center justify-between">
                  <div>
                    <span className="text-white font-medium">{trader.name}</span>
                    <span className="block text-xs text-green-400">+{trader.returnRate}%</span>
                  </div>
                  <button 
                    onClick={() => handleUnfollow(trader.id)}
                    className="text-gray-400 hover:text-red-400 text-sm"
                  >
                    إلغاء
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-neutral-800 rounded-lg p-4">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Award size={18} className="text-yellow-400" />
              أفضل المتداولين
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="البحث عن متداول..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-neutral-700 text-white rounded-lg pl-9 pr-3 py-2 text-sm border-none w-64"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-neutral-700 text-white rounded-lg px-3 py-2 text-sm border-none"
              >
                <option value="profit">الأعلى ربحاً</option>
                <option value="followers">الأكثر متابعة</option>
                <option value="winRate">أعلى نسبة نجاح</option>
              </select>

              <select
                value={filterStyle}
                onChange={(e) => setFilterStyle(e.target.value)}
                className="bg-neutral-700 text-white rounded-lg px-3 py-2 text-sm border-none"
              >
                <option value="ALL">كل الأنماط</option>
                <option value="SCALPING">سكالبينج</option>
                <option value="SWING">سوينج</option>
                <option value="GRID">شبكة</option>
                <option value="DCA">متوسط التكلفة</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTraders.map(trader => (
              <TraderCard
                key={trader.id}
                trader={trader}
                isFollowing={following.includes(trader.id)}
                onFollow={handleFollow}
                onUnfollow={handleUnfollow}
              />
            ))}
          </div>
        </div>

        <div className="bg-neutral-800 rounded-lg p-4">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-green-400" />
            إحصائيات النسخ
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-neutral-700 rounded p-4 text-center">
              <p className="text-2xl font-bold text-white">{following.length}</p>
              <p className="text-gray-400 text-sm">المتداولون المتابعون</p>
            </div>
            <div className="bg-neutral-700 rounded p-4 text-center">
              <p className="text-2xl font-bold text-green-400">+$1,250</p>
              <p className="text-gray-400 text-sm">أرباح النسخ</p>
            </div>
            <div className="bg-neutral-700 rounded p-4 text-center">
              <p className="text-2xl font-bold text-white">45</p>
              <p className="text-gray-400 text-sm">صفقات منسوخة</p>
            </div>
            <div className="bg-neutral-700 rounded p-4 text-center">
              <p className="text-2xl font-bold text-white">68%</p>
              <p className="text-gray-400 text-sm">نسبة النجاح</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}