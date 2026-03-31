'use client';

import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { CopiedTrader } from '@/types/copy';
import { 
  Copy, Plus, Search, Filter, Star, TrendingUp, Users, Award,
  ChevronRight, ChevronDown, MessageSquare, Eye, Check, X,
  ArrowUpRight, ArrowDownRight, Copy as CopyIcon, Bell, Heart
} from 'lucide-react';

const SAMPLE_TRADERS: CopiedTrader[] = [
  { id: '1', name: 'CryptoMaster99', description: 'متداول محترف متخصص في التداول السريع على العملات الرقمية الكبرى مع خبرة 5 سنوات', returnRate: 45, winRate: 72, totalTrades: 450, followers: 2500, monthlyFee: 29, isVerified: true, pairs: ['BTC', 'ETH', 'SOL'], tradingStyle: 'SCALPING', lastTradeAt: new Date(), createdAt: new Date() },
  { id: '2', name: 'AlgoTraderPro', description: 'تطبيق استراتيجيات ذكية باستخدام الذكاء الاصطناعي والتحليل الأساسي', returnRate: 32, winRate: 65, totalTrades: 1200, followers: 1800, monthlyFee: 19, isVerified: true, pairs: ['BTC', 'ETH', 'BNB'], tradingStyle: 'GRID', lastTradeAt: new Date(), createdAt: new Date() },
  { id: '3', name: 'TrendFollower', description: 'اتباع الاتجاه مع إدارة مخاطر صارمة ونجاح طويل الأمد', returnRate: 28, winRate: 58, totalTrades: 890, followers: 1200, monthlyFee: 15, isVerified: false, pairs: ['ETH', 'SOL', 'XRP'], tradingStyle: 'SWING', lastTradeAt: new Date(), createdAt: new Date() },
  { id: '4', name: 'DCA Expert', description: 'استراتيجية DCA على المدى الطويل مع عوائد مستقرة ومخاطر منخفضة', returnRate: 22, winRate: 85, totalTrades: 2500, followers: 3500, monthlyFee: 9, isVerified: true, pairs: ['BTC', 'ETH'], tradingStyle: 'DCA', lastTradeAt: new Date(), createdAt: new Date() },
  { id: '5', name: 'GridMaster', description: 'تداول الشبكة للاستفادة من التذبذب العرضي في السوق الجانبي', returnRate: 35, winRate: 70, totalTrades: 1500, followers: 900, monthlyFee: 25, isVerified: true, pairs: ['BNB', 'SOL', 'MATIC'], tradingStyle: 'GRID', lastTradeAt: new Date(), createdAt: new Date() },
  { id: '6', name: 'SwingKing', description: 'تداول يومي على timeframe كبير مع نسبة مخاطر محسوبة', returnRate: 18, winRate: 55, totalTrades: 320, followers: 600, monthlyFee: 12, isVerified: false, pairs: ['BTC', 'ETH'], tradingStyle: 'SWING', lastTradeAt: new Date(), createdAt: new Date() },
];

const generateProfitChart = (data: number[]) => ({
  grid: { left: 0, right: 0, top: 0, bottom: 0 },
  xAxis: { type: 'category' as const, show: false as const, data: Array.from({ length: data.length }, (_, i) => i) },
  yAxis: { type: 'value' as const, show: false as const },
  series: [{
    type: 'line' as const,
    data,
    smooth: true as const,
    showSymbol: false as const,
    lineStyle: { color: '#22C55E', width: 2 },
    areaStyle: {
      color: {
        type: 'linear' as const,
        x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: '#22C55E40' },
          { offset: 1, color: '#22C55E00' }
        ]
      }
    }
  }],
  tooltip: { show: false as const }
});

const TRADING_STYLE_CONFIG: Record<string, { label: string; color: string }> = {
  SCALPING: { label: 'سكالبينج', color: '#EF4444' },
  SWING: { label: 'سوينج', color: '#3B82F6' },
  GRID: { label: 'شبكة', color: '#8B5CF6' },
  DCA: { label: 'متوسط التكلفة', color: '#22C55E' },
  HYBRID: { label: 'هجين', color: '#F59E0B' },
};

export default function AdvancedCopyTradingPage() {
  const [traders] = useState<CopiedTrader[]>(SAMPLE_TRADERS);
  const [following, setFollowing] = useState<string[]>(['2', '4']);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'profit' | 'followers' | 'winRate' | 'trades'>('profit');
  const [filterStyle, setFilterStyle] = useState<string>('ALL');
  const [filterVerified, setFilterVerified] = useState<boolean | null>(null);
  const [expandedTrader, setExpandedTrader] = useState<string | null>(null);

  const filteredTraders = traders
    .filter(t => {
      if (searchQuery && !t.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filterStyle !== 'ALL' && t.tradingStyle !== filterStyle) return false;
      if (filterVerified !== null && t.isVerified !== filterVerified) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'profit') return b.returnRate - a.returnRate;
      if (sortBy === 'followers') return b.followers - a.followers;
      if (sortBy === 'winRate') return b.winRate - a.winRate;
      return b.totalTrades - a.totalTrades;
    });

  const handleFollow = (traderId: string) => {
    if (following.includes(traderId)) {
      setFollowing(following.filter(id => id !== traderId));
    } else {
      setFollowing([...following, traderId]);
    }
  };

  const followingTraders = traders.filter(t => following.includes(t.id));
  const totalCopiedProfit = followingTraders.reduce((sum, t) => sum + (t.returnRate * 10), 0);
  const totalCopiedTrades = followingTraders.reduce((sum, t) => sum + t.totalTrades, 0);

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6">
          <CopyIcon className="text-white" size={24} />
        </div>

        <nav className="space-y-2 w-full px-2">
          {[
            { icon: CopyIcon, active: true, label: 'Marketplace' },
            { icon: Users, active: false, label: 'My Traders' },
            { icon: TrendingUp, active: false, label: 'Performance' },
            { icon: Award, active: false, label: 'Leaderboard' },
            { icon: Bell, active: false, label: 'Alerts' },
            { icon: Star, active: false, label: 'Favorites' },
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active 
                  ? 'bg-green-600 text-white' 
                  : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
              }`}
              title={item.label}
            >
              <item.icon size={20} />
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-xl font-bold text-white">Copy Trading Marketplace</h1>
            <p className="text-xs text-gray-500">Follow successful traders and copy their trades automatically</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Filter size={18} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Award size={18} />
            </button>
          </div>
        </header>

        {/* Following Stats */}
        {following.length > 0 && (
          <div className="bg-gradient-to-r from-green-900/50 to-green-800/30 border-b border-green-700/30 px-6 py-4 shrink-0">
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
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="text-green-400 font-bold text-lg">+${totalCopiedProfit.toFixed(0)}</div>
                  <div className="text-xs text-gray-500">Total Profit</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-bold text-lg">{totalCopiedTrades}</div>
                  <div className="text-xs text-gray-500">Copied Trades</div>
                </div>
                <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium">
                  Manage Settings
                </button>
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

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-neutral-700 text-white text-sm rounded-lg px-3 py-2 border-none"
            >
              <option value="profit">Highest Returns</option>
              <option value="followers">Most Followers</option>
              <option value="winRate">Best Win Rate</option>
              <option value="trades">Most Trades</option>
            </select>

            <select
              value={filterStyle}
              onChange={(e) => setFilterStyle(e.target.value)}
              className="bg-neutral-700 text-white text-sm rounded-lg px-3 py-2 border-none"
            >
              <option value="ALL">All Styles</option>
              <option value="SCALPING">سكالبينج</option>
              <option value="SWING">سوينج</option>
              <option value="GRID">شبكة</option>
              <option value="DCA">متوسط التكلفة</option>
            </select>

            <button
              onClick={() => setFilterVerified(filterVerified === true ? null : true)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-colors ${
                filterVerified === true 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : 'border-neutral-600 text-gray-400 hover:border-gray-500'
              }`}
            >
              <Award size={14} /> Verified Only
            </button>
          </div>

          <div className="text-gray-500 text-sm">
            {filteredTraders.length} traders found
          </div>
        </div>

        {/* Traders Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTraders.map((trader) => {
              const isFollowing = following.includes(trader.id);
              const styleConfig = TRADING_STYLE_CONFIG[trader.tradingStyle];
              const profitHistory = Array.from({ length: 30 }, (_, i) => 100 + (trader.returnRate * 2) * (i / 30) + Math.random() * 5);
              
              return (
                <div 
                  key={trader.id}
                  className="bg-neutral-800 rounded-xl border border-neutral-700 hover:border-neutral-600 transition-all overflow-hidden"
                >
                  {/* Header */}
                  <div className="p-4 bg-gradient-to-r from-neutral-800 to-neutral-750 border-b border-neutral-700/50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold">
                          {trader.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-white font-semibold">{trader.name}</span>
                            {trader.isVerified && (
                              <Award size={14} className="text-blue-400" />
                            )}
                          </div>
                          <span 
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${styleConfig.color}20`, color: styleConfig.color }}
                          >
                            {styleConfig.label}
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => setExpandedTrader(expandedTrader === trader.id ? null : trader.id)}
                        className="p-1.5 text-gray-400 hover:text-white"
                      >
                        {expandedTrader === trader.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="p-4 space-y-4">
                    <div className="h-20 -mx-4">
                      <ReactECharts 
                        option={generateProfitChart(profitHistory)}
                        style={{ height: '100%', width: '100%' }}
                        opts={{ renderer: 'canvas' }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-neutral-700/50 rounded-lg p-3">
                        <div className="text-gray-500 text-xs mb-1">Return</div>
                        <div className="text-green-400 font-bold text-lg">+{trader.returnRate}%</div>
                      </div>
                      <div className="bg-neutral-700/50 rounded-lg p-3">
                        <div className="text-gray-500 text-xs mb-1">Win Rate</div>
                        <div className="text-white font-bold text-lg">{trader.winRate}%</div>
                      </div>
                      <div className="bg-neutral-700/50 rounded-lg p-3">
                        <div className="text-gray-500 text-xs mb-1">Trades</div>
                        <div className="text-white font-bold">{trader.totalTrades}</div>
                      </div>
                      <div className="bg-neutral-700/50 rounded-lg p-3">
                        <div className="text-gray-500 text-xs mb-1">Followers</div>
                        <div className="text-white font-bold">{trader.followers.toLocaleString()}</div>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm line-clamp-2">{trader.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-500">
                        {trader.pairs.join(' • ')}
                      </div>
                      <div className="text-white font-semibold">
                        ${trader.monthlyFee}/mo
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2 border-t border-neutral-700">
                      <button
                        onClick={() => handleFollow(trader.id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isFollowing 
                            ? 'bg-green-600 hover:bg-green-700 text-white' 
                            : 'bg-gradient-to-r from-green-600 to-blue-600 hover:opacity-90 text-white'
                        }`}
                      >
                        {isFollowing ? (
                          <>
                            <Check size={16} /> Following
                          </>
                        ) : (
                          <>
                            <CopyIcon size={16} /> Copy Trades
                          </>
                        )}
                      </button>
                      <button className="p-2.5 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-2.5 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                        <MessageSquare size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedTrader === trader.id && (
                    <div className="px-4 pb-4 border-t border-neutral-700 pt-4 bg-neutral-750">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-gray-500 text-xs">Monthly Fee</div>
                          <div className="text-white">${trader.monthlyFee}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">Commission</div>
                          <div className="text-white">10% of profit</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">Min. Copy Amount</div>
                          <div className="text-white">$100</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">Max. Daily Loss</div>
                          <div className="text-red-400">5%</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}