'use client';

import { useState } from 'react';
import { useTradingStore } from '@/stores/tradingStore';
import { useBotsStore } from '@/stores/botsStore';
import { AdvancedChart } from '@/components/charts/AdvancedChart';
import ReactECharts from 'echarts-for-react';
import { 
  TrendingUp, TrendingDown, Wallet, Bot, Activity, BarChart3, 
  PieChart, Calendar, Target, Shield, Zap, Globe, Moon, Sun,
  Plus, ArrowUpRight, ArrowDownRight, RefreshCw, Download, Settings
} from 'lucide-react';

const generateChartOption = (data: number[], color: string, gradient: boolean = false) => ({
  grid: { left: 0, right: 0, top: 10, bottom: 0 },
  xAxis: { 
    type: 'category', 
    show: false,
    data: Array.from({ length: data.length }, (_, i) => i)
  },
  yAxis: { 
    type: 'value', 
    show: false 
  },
  series: [{
    type: 'line',
    data,
    smooth: true,
    showSymbol: false,
    lineStyle: { color, width: 2 },
    areaStyle: gradient ? {
      color: {
        type: 'linear',
        x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: color + '40' },
          { offset: 1, color: color + '00' }
        ]
      }
    } : undefined
  }],
  tooltip: { show: false }
});

export default function AdvancedDashboard() {
  const { mode, positions, trades } = useTradingStore();
  const { bots } = useBotsStore();
  
  const [timeRange, setTimeRange] = useState('1D');
  
  const demoBalance = 10000;
  const realBalance = 5000;
  const balance = mode === 'DEMO' ? demoBalance : realBalance;
  
  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
  const activeBots = bots.filter(b => b.status === 'RUNNING').length;
  const totalProfit = bots.reduce((sum, b) => sum + b.totalProfit, 0);
  
  const pnlPercent = ((totalPnL / balance) * 100);
  
  const portfolioData = [30, 45, 60, 55, 70, 65, 80, 75, 90, 85, 100, 95];
  const equityCurveData = [10000, 10200, 10150, 10400, 10600, 10500, 10800, 11000, 11200, 11100, 11500, 11800];
  
  const portfolioChartOption = generateChartOption(portfolioData, '#3B82F6', true);
  const equityChartOption = generateChartOption(equityCurveData, '#22C55E', true);

  const statsCards = [
    { 
      title: 'Total Balance', 
      value: `$${balance.toLocaleString()}`, 
      icon: Wallet, 
      color: 'blue',
      change: '+2.4%',
      positive: true
    },
    { 
      title: 'Total P/L', 
      value: `${totalPnL >= 0 ? '+' : ''}$${totalPnL.toFixed(2)}`, 
      icon: totalPnL >= 0 ? TrendingUp : TrendingDown, 
      color: totalPnL >= 0 ? 'green' : 'red',
      change: `${pnlPercent >= 0 ? '+' : ''}${pnlPercent.toFixed(2)}%`,
      positive: totalPnL >= 0
    },
    { 
      title: 'Active Bots', 
      value: `${activeBots}`, 
      icon: Bot, 
      color: 'purple',
      subtitle: `${bots.length} total`
    },
    { 
      title: 'Bot Profit', 
      value: `${totalProfit >= 0 ? '+' : ''}$${totalProfit.toFixed(2)}`, 
      icon: totalProfit >= 0 ? Target : Activity, 
      color: totalProfit >= 0 ? 'green' : 'red',
      change: `${((totalProfit / balance) * 100).toFixed(1)}%`,
      positive: totalProfit >= 0
    },
  ];

  const recentTrades = [
    { symbol: 'BTC/USDT', side: 'BUY', amount: 0.01, price: 45100, profit: 25.50, time: '2 min ago' },
    { symbol: 'ETH/USDT', side: 'SELL', amount: 0.5, price: 2450, profit: -12.30, time: '15 min ago' },
    { symbol: 'SOL/USDT', side: 'BUY', amount: 10, price: 120, profit: 45.00, time: '1 hour ago' },
    { symbol: 'BNB/USDT', side: 'BUY', amount: 2, price: 310, profit: 8.50, time: '2 hours ago' },
  ];

  const topPerformers = [
    { name: 'DCA BTC Strategy', profit: 125.50, winRate: 68, trades: 15, status: 'RUNNING' },
    { name: 'Grid ETH Trading', profit: 45.20, winRate: 75, trades: 32, status: 'RUNNING' },
    { name: 'AI Signal Trader', profit: 89.00, winRate: 72, trades: 8, status: 'PAUSED' },
  ];

  const assets = [
    { symbol: 'BTC', name: 'Bitcoin', amount: 0.05, value: 2261.73, allocation: 45, color: '#F7931A' },
    { symbol: 'ETH', name: 'Ethereum', amount: 1.2, value: 1881.44, allocation: 36, color: '#627EEA' },
    { symbol: 'SOL', name: 'Solana', amount: 15, value: 900.00, allocation: 18, color: '#00FFA3' },
    { symbol: 'USDT', name: 'Tether', amount: 100, value: 100.00, allocation: 1, color: '#26A17B' },
  ];

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
          <TrendingUp className="text-white" size={24} />
        </div>

        <nav className="space-y-2 w-full px-2">
          {[
            { icon: Activity, active: true, label: 'Dashboard' },
            { icon: BarChart3, active: false, label: 'Trading' },
            { icon: Bot, active: false, label: 'Bots' },
            { icon: Globe, active: false, label: 'Copy' },
            { icon: PieChart, active: false, label: 'Portfolio' },
            { icon: Shield, active: false, label: 'Signals' },
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
              }`}
              title={item.label}
            >
              <item.icon size={20} />
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-2 w-full px-2">
          <button className="w-full aspect-square flex items-center justify-center rounded-xl text-gray-400 hover:bg-neutral-700 hover:text-white">
            <Settings size={20} />
          </button>
          <button className="w-full aspect-square flex items-center justify-center rounded-xl text-gray-400 hover:bg-neutral-700 hover:text-white">
            <Moon size={20} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
            <p className="text-xs text-gray-500">Welcome back, Trader</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-neutral-700 rounded-lg p-1">
              <button 
                onClick={() => useTradingStore.getState().setMode('DEMO')}
                className={`px-3 py-1.5 text-sm rounded ${mode === 'DEMO' ? 'bg-orange-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Demo
              </button>
              <button 
                onClick={() => useTradingStore.getState().setMode('REAL')}
                className={`px-3 py-1.5 text-sm rounded ${mode === 'REAL' ? 'bg-green-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Real
              </button>
            </div>

            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <RefreshCw size={18} />
            </button>
            
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg relative">
              <Activity size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-neutral-700">
              <div className="text-right">
                <div className="text-white text-sm font-medium">Trader Account</div>
                <div className="text-xs text-gray-500">Pro Plan</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                ت
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {statsCards.map((stat, i) => {
              const Icon = stat.icon;
              const colorClasses: Record<string, string> = {
                blue: 'bg-blue-500/20 text-blue-400',
                green: 'bg-green-500/20 text-green-400',
                red: 'bg-red-500/20 text-red-400',
                purple: 'bg-purple-500/20 text-purple-400',
              };
              
              return (
                <div key={i} className="bg-neutral-800 rounded-xl p-5 border border-neutral-700 hover:border-neutral-600 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2.5 rounded-lg ${colorClasses[stat.color]}`}>
                      <Icon size={20} />
                    </div>
                    {stat.change && (
                      <span className={`text-xs px-2 py-1 rounded-full ${stat.positive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {stat.change}
                      </span>
                    )}
                  </div>
                  <div className="text-gray-400 text-sm mb-1">{stat.title}</div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  {stat.subtitle && (
                    <div className="text-xs text-gray-500 mt-1">{stat.subtitle}</div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Portfolio Chart */}
            <div className="lg:col-span-2 bg-neutral-800 rounded-xl p-5 border border-neutral-700">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold">Portfolio Performance</h3>
                  <p className="text-xs text-gray-500">Your equity curve over time</p>
                </div>
                <div className="flex gap-1">
                  {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeRange(tf)}
                      className={`px-3 py-1 text-xs rounded transition-colors ${
                        timeRange === tf 
                          ? 'bg-blue-600 text-white' 
                          : 'text-gray-400 hover:text-white hover:bg-neutral-700'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
              <ReactECharts 
                option={equityChartOption} 
                style={{ height: 200 }}
                opts={{ renderer: 'canvas' }}
              />
              <div className="flex justify-between mt-4 text-xs">
                <div>
                  <span className="text-gray-500">Start: </span>
                  <span className="text-white">$10,000</span>
                </div>
                <div>
                  <span className="text-gray-500">Current: </span>
                  <span className="text-green-400">$11,800</span>
                </div>
                <div>
                  <span className="text-gray-500">Return: </span>
                  <span className="text-green-400">+18%</span>
                </div>
              </div>
            </div>

            {/* Asset Allocation */}
            <div className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
              <h3 className="text-white font-semibold mb-4">Asset Allocation</h3>
              <ReactECharts 
                option={{
                  series: [{
                    type: 'pie',
                    radius: ['50%', '70%'],
                    center: ['50%', '50%'],
                    data: assets.map(a => ({ value: a.allocation, name: a.symbol, itemStyle: { color: a.color } })),
                    label: { show: false },
                    emphasis: { label: { show: false } }
                  }],
                  tooltip: { 
                    trigger: 'item',
                    backgroundColor: 'rgba(30, 30, 30, 0.95)',
                    borderColor: '#333',
                    textStyle: { color: '#fff' }
                  }
                }}
                style={{ height: 180 }}
                opts={{ renderer: 'canvas' }}
              />
              <div className="mt-4 space-y-2">
                {assets.map((asset) => (
                  <div key={asset.symbol} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: asset.color }} />
                      <span className="text-gray-400">{asset.symbol}</span>
                    </div>
                    <span className="text-white">{asset.allocation}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Recent Trades */}
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-neutral-700">
                <h3 className="text-white font-semibold">Recent Trades</h3>
                <button className="text-blue-400 text-sm hover:underline">View All</button>
              </div>
              <div className="divide-y divide-neutral-700">
                {recentTrades.map((trade, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-neutral-750 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${trade.side === 'BUY' ? 'bg-green-600/20' : 'bg-red-600/20'}`}>
                        {trade.side === 'BUY' ? (
                          <ArrowUpRight size={16} className="text-green-400" />
                        ) : (
                          <ArrowDownRight size={16} className="text-red-400" />
                        )}
                      </div>
                      <div>
                        <div className="text-white font-medium">{trade.symbol}</div>
                        <div className="text-gray-500 text-xs">{trade.time}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white">{trade.amount}</div>
                      <div className={`text-sm ${trade.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Performers */}
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-neutral-700">
                <h3 className="text-white font-semibold">Top Performing Bots</h3>
                <button className="text-blue-400 text-sm hover:underline">View All</button>
              </div>
              <div className="divide-y divide-neutral-700">
                {topPerformers.map((bot, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-neutral-750 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        bot.status === 'RUNNING' ? 'bg-green-600/20' : 'bg-yellow-600/20'
                      }`}>
                        <Bot size={16} className={bot.status === 'RUNNING' ? 'text-green-400' : 'text-yellow-400'} />
                      </div>
                      <div>
                        <div className="text-white font-medium">{bot.name}</div>
                        <div className="text-gray-500 text-xs">{bot.trades} trades • {bot.winRate}% win rate</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${bot.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {bot.profit >= 0 ? '+' : ''}${bot.profit.toFixed(2)}
                      </div>
                      <div className={`text-xs px-2 py-0.5 rounded-full ${
                        bot.status === 'RUNNING' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {bot.status === 'RUNNING' ? 'Running' : 'Paused'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-neutral-700">
                <button className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  <Plus size={16} /> Create New Bot
                </button>
              </div>
            </div>
          </div>

          {/* Risk Management */}
          <div className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Risk Management</h3>
              <button className="text-gray-400 hover:text-white">
                <Settings size={18} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield size={16} className="text-blue-400" />
                  <span className="text-gray-400 text-sm">Max Position Size</span>
                </div>
                <div className="text-white font-semibold text-lg">10%</div>
                <div className="text-xs text-gray-500">of portfolio</div>
              </div>
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={16} className="text-red-400" />
                  <span className="text-gray-400 text-sm">Stop Loss</span>
                </div>
                <div className="text-white font-semibold text-lg">2%</div>
                <div className="text-xs text-gray-500">per trade</div>
              </div>
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target size={16} className="text-green-400" />
                  <span className="text-gray-400 text-sm">Take Profit</span>
                </div>
                <div className="text-white font-semibold text-lg">3:1</div>
                <div className="text-xs text-gray-500">risk/reward</div>
              </div>
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={16} className="text-yellow-400" />
                  <span className="text-gray-400 text-sm">Daily Limit</span>
                </div>
                <div className="text-white font-semibold text-lg">5%</div>
                <div className="text-xs text-gray-500">max daily loss</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}