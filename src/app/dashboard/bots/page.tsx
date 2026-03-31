'use client';

import { useState } from 'react';
import { useBotsStore } from '@/stores/botsStore';
import ReactECharts from 'echarts-for-react';
import { BotType } from '@/types/bots';
import { 
  Bot, Plus, Play, Pause, Square, Trash2, Settings, Copy, MoreHorizontal,
  TrendingUp, TrendingDown, BarChart2, PieChart, Calendar, Zap, Cpu,
  ArrowUpRight, ArrowDownRight, Filter, Search, Download, Upload,
  ChevronRight, ChevronDown, Layers, Eye, Edit, Archive
} from 'lucide-react';

const generateBotPerformanceChart = (data: number[]) => ({
  grid: { left: 40, right: 20, top: 10, bottom: 20 },
  xAxis: { 
    type: 'category', 
    show: false,
    data: Array.from({ length: data.length }, (_, i) => i)
  },
  yAxis: { 
    type: 'value', 
    show: false,
    min: Math.min(...data) * 0.95,
    max: Math.max(...data) * 1.05
  },
  series: [{
    type: 'line',
    data,
    smooth: true,
    showSymbol: false,
    lineStyle: { color: '#22C55E', width: 2 },
    areaStyle: {
      color: {
        type: 'linear',
        x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: '#22C55E40' },
          { offset: 1, color: '#22C55E00' }
        ]
      }
    }
  }],
  tooltip: { show: false }
});

const BOT_TYPE_CONFIG: Record<BotType, { icon: any; label: string; color: string; gradient: string }> = {
  DCA: { icon: TrendingUp, label: 'DCA Bot', color: '#3B82F6', gradient: 'from-blue-500 to-blue-600' },
  GRID: { icon: BarChart2, label: 'Grid Bot', color: '#8B5CF6', gradient: 'from-purple-500 to-purple-600' },
  SIGNAL: { icon: Zap, label: 'Signal Bot', color: '#F59E0B', gradient: 'from-yellow-500 to-yellow-600' },
  AI: { icon: Cpu, label: 'AI Bot', color: '#22C55E', gradient: 'from-green-500 to-green-600' },
};

const TEMPLATES = [
  { name: 'Conservative DCA', type: 'DCA', risk: 'Low', description: 'Safe DCA strategy with tight stops', icon: '🛡️' },
  { name: 'Aggressive Grid', type: 'GRID', risk: 'High', description: 'High frequency grid trading', icon: '⚡' },
  { name: 'AI Smart Trading', type: 'AI', risk: 'Medium', description: 'AI-powered trend following', icon: '🧠' },
  { name: 'Signal Copier', type: 'SIGNAL', risk: 'Medium', description: 'Follow trading signals', icon: '📡' },
];

export default function AdvancedBotsPage() {
  const { bots, startBot, stopBot, pauseBot, removeBot } = useBotsStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'RUNNING' | 'PAUSED' | 'STOPPED'>('ALL');
  const [filterType, setFilterType] = useState<'ALL' | BotType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [expandedBot, setExpandedBot] = useState<string | null>(null);

  const allBots = bots.length > 0 ? bots : [
    { id: '1', name: 'DCA BTC Strategy', type: 'DCA' as BotType, status: 'RUNNING' as const, symbol: 'BTC/USDT', direction: 'LONG' as const, baseOrderSize: 100, safetyOrderSize: 50, maxSafetyOrders: 5, priceDeviation: 1, takeProfitPercent: 1, stopLossPercent: 5, totalInvested: 450, totalProfit: 125.50, dealsCount: 15, winRate: 68, createdAt: new Date(), updatedAt: new Date() },
    { id: '2', name: 'Grid ETH Trading', type: 'GRID' as BotType, status: 'RUNNING' as const, symbol: 'ETH/USDT', direction: 'LONG' as const, baseOrderSize: 200, safetyOrderSize: 100, maxSafetyOrders: 10, priceDeviation: 0.5, takeProfitPercent: 0.5, stopLossPercent: 3, totalInvested: 800, totalProfit: 45.20, dealsCount: 32, winRate: 75, createdAt: new Date(), updatedAt: new Date() },
    { id: '3', name: 'AI Signal Trader', type: 'AI' as BotType, status: 'PAUSED' as const, symbol: 'SOL/USDT', direction: 'LONG' as const, baseOrderSize: 150, safetyOrderSize: 75, maxSafetyOrders: 3, priceDeviation: 2, takeProfitPercent: 2, stopLossPercent: 4, totalInvested: 300, totalProfit: 89.00, dealsCount: 8, winRate: 72, createdAt: new Date(), updatedAt: new Date() },
    { id: '4', name: 'Signal Follower', type: 'SIGNAL' as BotType, status: 'STOPPED' as const, symbol: 'BNB/USDT', direction: 'SHORT' as const, baseOrderSize: 100, safetyOrderSize: 50, maxSafetyOrders: 5, priceDeviation: 1.5, takeProfitPercent: 1.5, stopLossPercent: 6, totalInvested: 200, totalProfit: -15.30, dealsCount: 5, winRate: 40, createdAt: new Date(), updatedAt: new Date() },
    { id: '5', name: 'Grid BTC Classic', type: 'GRID' as BotType, status: 'RUNNING' as const, symbol: 'BTC/USDT', direction: 'SHORT' as const, baseOrderSize: 500, safetyOrderSize: 250, maxSafetyOrders: 8, priceDeviation: 0.3, takeProfitPercent: 0.3, stopLossPercent: 2, totalInvested: 2500, totalProfit: 178.90, dealsCount: 45, winRate: 82, createdAt: new Date(), updatedAt: new Date() },
  ];

  const filteredBots = allBots.filter(bot => {
    if (filterStatus !== 'ALL' && bot.status !== filterStatus) return false;
    if (filterType !== 'ALL' && bot.type !== filterType) return false;
    if (searchQuery && !bot.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const totalProfit = filteredBots.reduce((sum, b) => sum + b.totalProfit, 0);
  const activeBots = filteredBots.filter(b => b.status === 'RUNNING').length;
  const totalDeals = filteredBots.reduce((sum, b) => sum + b.dealsCount, 0);
  const avgWinRate = filteredBots.reduce((sum, b) => sum + b.winRate, 0) / filteredBots.length;

  const performanceData = [100, 105, 102, 110, 108, 115, 120, 118, 125, 130, 128, 135];

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
          <Bot className="text-white" size={24} />
        </div>

        <nav className="space-y-2 w-full px-2">
          {[
            { icon: Bot, active: true, label: 'Bots' },
            { icon: TrendingUp, active: false, label: 'Strategies' },
            { icon: Layers, active: false, label: 'Templates' },
            { icon: Calendar, active: false, label: 'History' },
            { icon: BarChart2, active: false, label: 'Analytics' },
            { icon: PieChart, active: false, label: 'Reports' },
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active 
                  ? 'bg-purple-600 text-white' 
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
            <h1 className="text-xl font-bold text-white">Trading Bots</h1>
            <p className="text-xs text-gray-500">Manage and monitor your automated trading bots</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Upload size={18} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Download size={18} />
            </button>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <Plus size={18} /> Create Bot
            </button>
          </div>
        </header>

        {/* Stats Bar */}
        <div className="bg-neutral-800/50 border-b border-neutral-700 px-6 py-4 shrink-0">
          <div className="grid grid-cols-5 gap-4">
            {[
              { label: 'Total Bots', value: allBots.length, icon: Bot },
              { label: 'Active', value: activeBots, icon: Play, color: 'text-green-400' },
              { label: 'Total Profit', value: `$${totalProfit.toFixed(2)}`, icon: TrendingUp, color: totalProfit >= 0 ? 'text-green-400' : 'text-red-400' },
              { label: 'Total Deals', value: totalDeals, icon: BarChart2 },
              { label: 'Avg Win Rate', value: `${avgWinRate.toFixed(1)}%`, icon: TrendingDown, color: 'text-blue-400' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <stat.icon size={18} className={stat.color || 'text-gray-400'} />
                <div>
                  <div className={`text-lg font-bold ${stat.color || 'text-white'}`}>{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-neutral-800 px-6 py-3 border-b border-neutral-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search bots..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-neutral-700 text-white rounded-lg pl-9 pr-3 py-2 text-sm border-none w-64 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="flex items-center gap-1 bg-neutral-700 rounded-lg p-1">
              {(['ALL', 'RUNNING', 'PAUSED', 'STOPPED'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1 text-xs rounded transition-colors ${
                    filterStatus === status 
                      ? 'bg-purple-600 text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {status === 'ALL' ? 'All' : status}
                </button>
              ))}
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="bg-neutral-700 text-white text-sm rounded-lg px-3 py-2 border-none"
            >
              <option value="ALL">All Types</option>
              <option value="DCA">DCA</option>
              <option value="GRID">Grid</option>
              <option value="SIGNAL">Signal</option>
              <option value="AI">AI</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-neutral-700 text-white' : 'text-gray-400'}`}
            >
              <Bot size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-neutral-700 text-white' : 'text-gray-400'}`}
            >
              <BarChart2 size={18} />
            </button>
          </div>
        </div>

        {/* Bots Grid/List */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredBots.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Bot size={64} className="text-gray-600 mb-4" />
              <h3 className="text-white text-xl font-medium mb-2">No Bots Found</h3>
              <p className="text-gray-500 mb-6">Create your first bot to start automated trading</p>
              <button 
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium"
              >
                <Plus size={18} /> Create Bot
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBots.map((bot) => {
                const config = BOT_TYPE_CONFIG[bot.type];
                const Icon = config.icon;
                const performance = Array.from({ length: 20 }, (_, i) => 100 + Math.random() * 30 + (i * 2));
                
                return (
                  <div 
                    key={bot.id} 
                    className="bg-neutral-800 rounded-xl border border-neutral-700 hover:border-neutral-600 transition-all overflow-hidden group"
                  >
                    {/* Header */}
                    <div className={`p-4 bg-gradient-to-r ${config.gradient} relative`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                            <Icon size={20} className="text-white" />
                          </div>
                          <div>
                            <div className="text-white font-semibold">{bot.name}</div>
                            <div className="text-white/70 text-xs">{bot.symbol}</div>
                          </div>
                        </div>
                        <button className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 text-white">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                      
                      {/* Mini Chart */}
                      <div className="mt-3 h-16 -mx-4 -mb-4 opacity-50">
                        <ReactECharts 
                          option={generateBotPerformanceChart(performance)} 
                          style={{ height: '100%', width: '100%' }}
                          opts={{ renderer: 'canvas' }}
                        />
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500 text-sm">Status</span>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          bot.status === 'RUNNING' ? 'bg-green-500/20 text-green-400' :
                          bot.status === 'PAUSED' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {bot.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className="text-gray-500 text-xs">Total Profit</div>
                          <div className={`font-semibold ${bot.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {bot.totalProfit >= 0 ? '+' : ''}${bot.totalProfit.toFixed(2)}
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">Win Rate</div>
                          <div className="text-white font-semibold">{bot.winRate}%</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">Deals</div>
                          <div className="text-white font-semibold">{bot.dealsCount}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">Invested</div>
                          <div className="text-white font-semibold">${bot.totalInvested}</div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-2 border-t border-neutral-700">
                        {bot.status === 'STOPPED' ? (
                          <button 
                            onClick={() => startBot(bot.id)}
                            className="flex-1 flex items-center justify-center gap-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
                          >
                            <Play size={14} /> Start
                          </button>
                        ) : bot.status === 'RUNNING' ? (
                          <button 
                            onClick={() => pauseBot(bot.id)}
                            className="flex-1 flex items-center justify-center gap-1 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm transition-colors"
                          >
                            <Pause size={14} /> Pause
                          </button>
                        ) : (
                          <button 
                            onClick={() => startBot(bot.id)}
                            className="flex-1 flex items-center justify-center gap-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
                          >
                            <Play size={14} /> Resume
                          </button>
                        )}
                        <button 
                          onClick={() => stopBot(bot.id)}
                          className="p-2 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors"
                        >
                          <Square size={14} />
                        </button>
                        <button 
                          onClick={() => removeBot(bot.id)}
                          className="p-2 bg-neutral-700 hover:bg-red-600/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredBots.map((bot) => {
                const config = BOT_TYPE_CONFIG[bot.type];
                const Icon = config.icon;
                
                return (
                  <div 
                    key={bot.id}
                    className="bg-neutral-800 rounded-lg border border-neutral-700 hover:border-neutral-600 transition-colors"
                  >
                    <div 
                      className="flex items-center justify-between p-4 cursor-pointer"
                      onClick={() => setExpandedBot(expandedBot === bot.id ? null : bot.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.color}/20`}>
                          <Icon size={20} className={config.color.replace('text-', 'text-')} />
                        </div>
                        <div>
                          <div className="text-white font-medium">{bot.name}</div>
                          <div className="text-gray-500 text-sm">{bot.symbol} • {config.label}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <div className="text-gray-500 text-xs">Status</div>
                          <span className={`px-2 py-0.5 text-xs rounded-full ${
                            bot.status === 'RUNNING' ? 'bg-green-500/20 text-green-400' :
                            bot.status === 'PAUSED' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {bot.status}
                          </span>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs">Profit</div>
                          <div className={`font-semibold ${bot.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {bot.totalProfit >= 0 ? '+' : ''}${bot.totalProfit.toFixed(2)}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs">Win Rate</div>
                          <div className="text-white font-semibold">{bot.winRate}%</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs">Deals</div>
                          <div className="text-white font-semibold">{bot.dealsCount}</div>
                        </div>
                        {expandedBot === bot.id ? (
                          <ChevronDown size={20} className="text-gray-400" />
                        ) : (
                          <ChevronRight size={20} className="text-gray-400" />
                        )}
                      </div>
                    </div>
                    
                    {expandedBot === bot.id && (
                      <div className="px-4 pb-4 border-t border-neutral-700 pt-4">
                        <div className="grid grid-cols-4 gap-4">
                          <div>
                            <div className="text-gray-500 text-xs">Base Order</div>
                            <div className="text-white">${bot.baseOrderSize}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs">Safety Order</div>
                            <div className="text-white">${bot.safetyOrderSize}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs">Take Profit</div>
                            <div className="text-green-400">{bot.takeProfitPercent}%</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs">Stop Loss</div>
                            <div className="text-red-400">{bot.stopLossPercent}%</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}