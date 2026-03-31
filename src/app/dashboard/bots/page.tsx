'use client';

import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useBotsStore } from '@/stores/botsStore';
import { Bot, BotType } from '@/types/bots';
import Link from 'next/link';
import { 
  TrendingUp, Cpu, Copy, PieChart, Settings, Activity, BarChart3,
  Play, Pause, Square, Trash2, Eye, Plus, Search, Download, Upload,
  Globe, Bot as BotIcon, Zap, Shield, Target, ChevronRight, ChevronDown
} from 'lucide-react';

const BOT_TYPE_CONFIG: Record<BotType, { icon: any; label: string; color: string; gradient: string }> = {
  DCA: { icon: TrendingUp, label: 'DCA Bot', color: '#3B82F6', gradient: 'from-blue-500 to-blue-600' },
  GRID: { icon: BarChart3, label: 'Grid Bot', color: '#8B5CF6', gradient: 'from-purple-500 to-purple-600' },
  SIGNAL: { icon: Zap, label: 'Signal Bot', color: '#F59E0B', gradient: 'from-yellow-500 to-yellow-600' },
  AI: { icon: Cpu, label: 'AI Bot', color: '#22C55E', gradient: 'from-green-500 to-green-600' },
  ARBITRAGE: { icon: Target, label: 'Arbitrage Bot', color: '#EC4899', gradient: 'from-pink-500 to-pink-600' },
  HEDGE: { icon: Shield, label: 'Hedge Bot', color: '#14B8A6', gradient: 'from-teal-500 to-teal-600' },
  MARTINGALE: { icon: Zap, label: 'Martingale Bot', color: '#F97316', gradient: 'from-orange-500 to-orange-600' },
};

export default function BotsPage() {
  const { bots, templates, startBot, stopBot, pauseBot, removeBot } = useBotsStore();
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [expandedBot, setExpandedBot] = useState<string | null>(null);

  const filteredBots = bots.filter(b => {
    if (filterStatus !== 'ALL' && b.status !== filterStatus) return false;
    if (filterType !== 'ALL' && b.type !== filterType) return false;
    if (searchQuery && !b.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const totalProfit = bots.reduce((sum, b) => sum + b.totalProfit, 0);
  const activeBots = bots.filter(b => b.status === 'RUNNING').length;

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
          <BotIcon className="text-white" size={18} />
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            { href: '/dashboard', icon: Activity, label: 'Dashboard' },
            { href: '/dashboard/trading', icon: TrendingUp, label: 'Trading' },
            { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents' },
            { href: '/dashboard/bots', icon: BotIcon, label: 'Bots', active: true },
            { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade' },
            { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio' },
          ].map((item) => (
            <Link key={item.href} href={item.href}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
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
            <h1 className="text-lg font-bold text-white">Trading Bots</h1>
            <p className="text-xs text-gray-500">Automated trading strategies</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Upload size={18} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Download size={18} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium text-sm hover:opacity-90">
              <Plus size={16} /> Create Bot
            </button>
          </div>
        </header>

        {/* Stats Bar */}
        <div className="bg-neutral-800/50 border-b border-neutral-700 px-6 py-3 shrink-0">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total Bots', value: bots.length, icon: BotIcon },
              { label: 'Active', value: activeBots, icon: Play, color: 'text-green-400' },
              { label: 'Total Profit', value: `$${totalProfit.toFixed(2)}`, icon: TrendingUp, color: totalProfit >= 0 ? 'text-green-400' : 'text-red-400' },
              { label: 'Win Rate', value: `${(bots.reduce((sum, b) => sum + b.winRate, 0) / Math.max(bots.length, 1)).toFixed(1)}%`, icon: Target, color: 'text-blue-400' },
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
              {['ALL', 'RUNNING', 'PAUSED', 'STOPPED'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1 text-xs rounded transition-colors ${
                    filterStatus === status ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'bg-neutral-700 text-white' : 'text-gray-400'}`}>
              <BotIcon size={18} />
            </button>
            <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'bg-neutral-700 text-white' : 'text-gray-400'}`}>
              <BarChart3 size={18} />
            </button>
          </div>
        </div>

        {/* Bots Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredBots.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <BotIcon size={64} className="text-gray-600 mb-4" />
              <h3 className="text-white text-xl font-medium mb-2">No Bots Found</h3>
              <p className="text-gray-500 mb-6">Create your first bot to start automated trading</p>
              <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium">
                <Plus size={18} /> Create Bot
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBots.map((bot) => {
                const config = BOT_TYPE_CONFIG[bot.type];
                const Icon = config.icon;
                const chartOption = {
                  grid: { left: 0, right: 0, top: 0, bottom: 0 },
                  xAxis: { type: 'category' as const, show: false as const, data: bot.profitChart.map((_, i) => i) },
                  yAxis: { type: 'value' as const, show: false as const },
                  series: [{
                    type: 'line' as const,
                    data: bot.profitChart,
                    smooth: true as const,
                    showSymbol: false as const,
                    lineStyle: { color: config.color, width: 2 },
                    areaStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: config.color + '40' }, { offset: 1, color: config.color + '00' }] } }
                  }],
                  tooltip: { show: false as const }
                };

                return (
                  <div key={bot.id} className="bg-neutral-800 rounded-xl border border-neutral-700 hover:border-neutral-600 transition-all overflow-hidden group">
                    <div className={`p-4 bg-gradient-to-r ${config.gradient} relative`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                            <Icon size={20} className="text-white" />
                          </div>
                          <div>
                            <div className="text-white font-semibold">{bot.name}</div>
                            <div className="text-white/70 text-xs">{bot.symbol} • {config.label}</div>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          bot.status === 'RUNNING' ? 'bg-green-500/30 text-green-100' :
                          bot.status === 'PAUSED' ? 'bg-yellow-500/30 text-yellow-100' :
                          'bg-gray-500/30 text-gray-100'
                        }`}>
                          {bot.status}
                        </span>
                      </div>
                      <div className="mt-3 h-12 -mx-4 -mb-4 opacity-50">
                        <ReactECharts option={chartOption} style={{ height: '100%', width: '100%' }} opts={{ renderer: 'canvas' }} />
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      <p className="text-gray-400 text-sm line-clamp-2">{bot.description}</p>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-neutral-700 rounded p-3">
                          <div className="text-gray-500 text-xs">Total Profit</div>
                          <div className={`font-bold ${bot.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {bot.totalProfit >= 0 ? '+' : ''}${bot.totalProfit.toFixed(2)}
                          </div>
                        </div>
                        <div className="bg-neutral-700 rounded p-3">
                          <div className="text-gray-500 text-xs">Win Rate</div>
                          <div className="text-white font-bold">{bot.winRate}%</div>
                        </div>
                        <div className="bg-neutral-700 rounded p-3">
                          <div className="text-gray-500 text-xs">Deals</div>
                          <div className="text-white font-bold">{bot.dealsCount}</div>
                        </div>
                        <div className="bg-neutral-700 rounded p-3">
                          <div className="text-gray-500 text-xs">Active</div>
                          <div className="text-white font-bold">{bot.activeDeals}</div>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2 border-t border-neutral-700">
                        {bot.status === 'STOPPED' ? (
                          <button onClick={() => startBot(bot.id)} className="flex-1 flex items-center justify-center gap-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors">
                            <Play size={14} /> Start
                          </button>
                        ) : bot.status === 'RUNNING' ? (
                          <button onClick={() => pauseBot(bot.id)} className="flex-1 flex items-center justify-center gap-1 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm transition-colors">
                            <Pause size={14} /> Pause
                          </button>
                        ) : (
                          <button onClick={() => startBot(bot.id)} className="flex-1 flex items-center justify-center gap-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors">
                            <Play size={14} /> Resume
                          </button>
                        )}
                        <button onClick={() => stopBot(bot.id)} className="p-2 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                          <Square size={14} />
                        </button>
                        <button className="p-2 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded-lg transition-colors">
                          <Settings size={14} />
                        </button>
                        <button onClick={() => removeBot(bot.id)} className="p-2 bg-neutral-700 hover:bg-red-600/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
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