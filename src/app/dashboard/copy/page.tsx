'use client';

import { useState } from 'react';
import { useTradingStore } from '@/stores/tradingStore';
import { useAgentsStore } from '@/stores/agentsStore';
import Link from 'next/link';
import { 
  TrendingUp, Cpu, Copy, PieChart, Settings, Activity, BarChart3,
  Play, Pause, Eye, MessageSquare, Search, Plus, Globe, Bot,
  Award, Users, Star, Filter, Bell
} from 'lucide-react';

const SAMPLE_TRADERS = [
  { id: '1', name: 'CryptoMaster99', displayName: 'Master Trader', avatar: '', bio: 'Professional crypto trader with 5 years experience', location: 'Dubai', tradingStyle: 'SCALPING' as const, isVerified: true, isPro: true, rating: 4.8, reviewCount: 245, followers: 2500, following: 12, totalCopiedTrades: 450, returnRate: 45.2, returnRateMonthly: 8.5, winRate: 72, avgProfit: 2.3, maxDrawdown: -8.5, sharpeRatio: 1.8, riskScore: 35, tradingPairs: ['BTC', 'ETH', 'SOL'], minCopyAmount: 100, copyFee: 29, feeType: 'MONTHLY' as const, feeValue: 29, profitChart: [100, 105, 103, 108, 112, 115, 118, 120, 125, 130], isActive: true, lastActiveAt: new Date(), createdAt: new Date() },
  { id: '2', name: 'AlgoTraderPro', displayName: 'Algo Pro', avatar: '', bio: 'AI-powered algorithmic trading', location: 'Singapore', tradingStyle: 'ALGO' as const, isVerified: true, isPro: true, rating: 4.6, reviewCount: 189, followers: 1800, following: 8, totalCopiedTrades: 1200, returnRate: 38.5, returnRateMonthly: 7.2, winRate: 68, avgProfit: 2.1, maxDrawdown: -12.3, sharpeRatio: 1.5, riskScore: 45, tradingPairs: ['BTC', 'ETH', 'BNB'], minCopyAmount: 200, copyFee: 19, feeType: 'MONTHLY' as const, feeValue: 19, profitChart: [100, 102, 101, 104, 103, 106, 105, 107, 108, 110], isActive: true, lastActiveAt: new Date(), createdAt: new Date() },
  { id: '3', name: 'SwingKing', displayName: 'Swing Master', avatar: '', bio: 'Swing trading expert with consistent returns', location: 'London', tradingStyle: 'SWING' as const, isVerified: false, isPro: false, rating: 4.2, reviewCount: 98, followers: 600, following: 15, totalCopiedTrades: 320, returnRate: 22.3, returnRateMonthly: 4.5, winRate: 58, avgProfit: 1.8, maxDrawdown: -15.2, sharpeRatio: 1.2, riskScore: 55, tradingPairs: ['BTC', 'ETH'], minCopyAmount: 50, copyFee: 12, feeType: 'MONTHLY' as const, feeValue: 12, profitChart: [100, 98, 102, 105, 103, 108, 106, 110, 112, 115], isActive: true, lastActiveAt: new Date(), createdAt: new Date() },
];

export default function CopyTradingPage() {
  const { mode } = useTradingStore();
  const [following, setFollowing] = useState<string[]>(['2']);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>('profit');
  const [filterStyle, setFilterStyle] = useState<string>('ALL');

  const filteredTraders = SAMPLE_TRADERS.filter(t => {
    if (searchQuery && !t.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filterStyle !== 'ALL' && t.tradingStyle !== filterStyle) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'profit') return b.returnRate - a.returnRate;
    if (sortBy === 'followers') return b.followers - a.followers;
    return b.winRate - a.winRate;
  });

  const handleFollow = (traderId: string) => {
    if (following.includes(traderId)) {
      setFollowing(following.filter(id => id !== traderId));
    } else {
      setFollowing([...following, traderId]);
    }
  };

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-6">
          <Copy className="text-white" size={18} />
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            { href: '/dashboard', icon: Activity, label: 'Dashboard' },
            { href: '/dashboard/trading', icon: TrendingUp, label: 'Trading' },
            { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents' },
            { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
            { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade', active: true },
            { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio' },
          ].map((item) => (
            <Link key={item.href} href={item.href}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active ? 'bg-green-600 text-white' : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
              }`}
              title={item.label}
            >
              <item.icon size={18} />
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-white">Copy Trading</h1>
            <p className="text-xs text-gray-500">Follow successful traders and copy their trades</p>
          </div>
        </header>

        {/* Following Stats */}
        {following.length > 0 && (
          <div className="bg-gradient-to-r from-green-900/50 to-green-800/30 border-b border-green-700/30 px-6 py-3 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-green-600/20 rounded-lg">
                  <Users size={20} className="text-green-400" />
                </div>
                <div>
                  <div className="text-white font-semibold">Following {following.length} Traders</div>
                  <div className="text-xs text-gray-400">Auto-copy enabled</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-neutral-800 px-6 py-3 border-b border-neutral-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search traders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-neutral-700 text-white rounded-lg pl-9 pr-3 py-2 text-sm border-none w-64 focus:ring-1 focus:ring-green-500"
              />
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-neutral-700 text-white text-sm rounded-lg px-3 py-2 border-none">
              <option value="profit">Highest Returns</option>
              <option value="followers">Most Followers</option>
              <option value="winRate">Best Win Rate</option>
            </select>
            <select value={filterStyle} onChange={(e) => setFilterStyle(e.target.value)} className="bg-neutral-700 text-white text-sm rounded-lg px-3 py-2 border-none">
              <option value="ALL">All Styles</option>
              <option value="SCALPING">Scalping</option>
              <option value="SWING">Swing</option>
              <option value="ALGO">Algorithmic</option>
            </select>
          </div>
        </div>

        {/* Traders Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTraders.map((trader) => {
              const isFollowing = following.includes(trader.id);
              return (
                <div key={trader.id} className="bg-neutral-800 rounded-xl border border-neutral-700 hover:border-neutral-600 transition-all overflow-hidden">
                  <div className="p-4 border-b border-neutral-700/50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold">
                          {trader.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-white font-semibold">{trader.name}</span>
                            {trader.isVerified && <Award size={14} className="text-blue-400" />}
                          </div>
                          <span className="text-xs px-2 py-0.5 rounded bg-neutral-700 text-gray-400">{trader.tradingStyle}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-neutral-700/50 rounded p-3">
                        <div className="text-gray-500 text-xs">Return</div>
                        <div className="text-green-400 font-bold text-lg">+{trader.returnRate}%</div>
                      </div>
                      <div className="bg-neutral-700/50 rounded p-3">
                        <div className="text-gray-500 text-xs">Win Rate</div>
                        <div className="text-white font-bold text-lg">{trader.winRate}%</div>
                      </div>
                      <div className="bg-neutral-700/50 rounded p-3">
                        <div className="text-gray-500 text-xs">Trades</div>
                        <div className="text-white font-bold">{trader.totalCopiedTrades}</div>
                      </div>
                      <div className="bg-neutral-700/50 rounded p-3">
                        <div className="text-gray-500 text-xs">Followers</div>
                        <div className="text-white font-bold">{trader.followers.toLocaleString()}</div>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm line-clamp-2">{trader.bio}</p>

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-500">{trader.tradingPairs.join(' • ')}</div>
                      <div className="text-white font-semibold">${trader.copyFee}/mo</div>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-neutral-700">
                      <button
                        onClick={() => handleFollow(trader.id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isFollowing 
                            ? 'bg-green-600 hover:bg-green-700 text-white' 
                            : 'bg-gradient-to-r from-green-600 to-blue-600 hover:opacity-90 text-white'
                        }`}
                      >
                        <Copy size={16} /> {isFollowing ? 'Following' : 'Copy Trades'}
                      </button>
                      <button className="p-2.5 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-2.5 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                        <MessageSquare size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}