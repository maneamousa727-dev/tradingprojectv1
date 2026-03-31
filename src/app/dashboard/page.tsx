'use client';

import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTradingStore } from '@/stores/tradingStore';
import { useBotsStore } from '@/stores/botsStore';
import { useAgentsStore } from '@/stores/agentsStore';
import { AdvancedChart } from '@/components/charts/AdvancedChart';
import Link from 'next/link';
import { 
  TrendingUp, TrendingDown, Wallet, Bot, Activity, BarChart3, 
  PieChart, Calendar, Target, Shield, Zap, Globe, Moon, Sun,
  Plus, ArrowUpRight, ArrowDownRight, RefreshCw, Download, Settings,
  Copy, LineChart, Bell, Cpu, AlertTriangle
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/dashboard', icon: Activity, label: 'Dashboard', active: true },
  { href: '/dashboard/trading', icon: LineChart, label: 'Trading' },
  { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents' },
  { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
  { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade' },
  { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio' },
  { href: '/dashboard/signals', icon: Bell, label: 'Signals' },
  { href: '/dashboard/backtest', icon: TrendingUp, label: 'Backtest' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function DashboardPage() {
  const { mode, setMode, positions, balances } = useTradingStore();
  const { bots } = useBotsStore();
  const { agents, analyses } = useAgentsStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const totalBalance = balances.reduce((sum, b) => sum + b.usdValue, 0);
  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
  const activeBots = bots.filter(b => b.status === 'RUNNING').length;
  const activeAgents = agents.filter(a => a.status === 'ACTIVE').length;

  const equityCurve = [10000, 10200, 10150, 10400, 10600, 10500, 10800, 11000, 11200, 11100, 11500, 11800, 12000, 11900, 12200];

  const equityChartOption = {
    grid: { left: 50, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: 'category',
      data: equityCurve.map((_, i) => `Day ${i + 1}`),
      axisLine: { lineStyle: { color: '#333' } },
      axisLabel: { color: '#666', fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#333' } },
      axisLabel: { color: '#666', fontSize: 10 },
      splitLine: { lineStyle: { color: '#222' } }
    },
    series: [{
      type: 'line',
      data: equityCurve,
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
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(30, 30, 30, 0.95)', borderColor: '#333', textStyle: { color: '#fff' } }
  };

  const pieOption = {
    series: [{
      type: 'pie',
      radius: ['50%', '75%'],
      data: balances.map(b => ({ value: b.usdValue, name: b.asset, itemStyle: { color: b.asset === 'USDT' ? '#26A17B' : b.asset === 'BTC' ? '#F7931A' : '#627EEA' } })),
      label: { show: false }
    }],
    tooltip: { trigger: 'item' as const, backgroundColor: 'rgba(30, 30, 30, 0.95)', borderColor: '#333', textStyle: { color: '#fff' } }
  };

  const recentTrades = [
    { symbol: 'BTC/USDT', side: 'BUY', amount: 0.01, price: 45100, profit: 25.50, time: '2 min ago', status: 'FILLED' },
    { symbol: 'ETH/USDT', side: 'SELL', amount: 0.5, price: 2450, profit: -12.30, time: '15 min ago', status: 'FILLED' },
    { symbol: 'SOL/USDT', side: 'BUY', amount: 10, price: 120, profit: 45.00, time: '1 hour ago', status: 'FILLED' },
  ];

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-neutral-800 border-r border-neutral-700 flex flex-col shrink-0 transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-56'}`}>
        <div className={`p-4 border-b border-neutral-700 flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white" size={16} />
              </div>
              <div>
                <span className="text-white font-bold">TradeFlow</span>
                <span className="text-xs bg-purple-600 text-white px-1 rounded ml-1">MAX</span>
              </div>
            </div>
          )}
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="text-gray-400 hover:text-white p-1 rounded">
            <Globe size={18} />
          </button>
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                item.active 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' 
                  : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
              } ${sidebarCollapsed ? 'justify-center' : ''}`}
              title={item.label}
            >
              <item.icon size={18} />
              {!sidebarCollapsed && <span className="text-sm">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className={`p-3 border-t border-neutral-700 ${sidebarCollapsed ? 'px-2' : ''}`}>
          <button 
            onClick={() => setMode(mode === 'DEMO' ? 'REAL' : 'DEMO')}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === 'DEMO' 
                ? 'bg-orange-600/20 text-orange-400 border border-orange-600/30 hover:bg-orange-600/30' 
                : 'bg-green-600/20 text-green-400 border border-green-600/30 hover:bg-green-600/30'
            } ${sidebarCollapsed ? 'justify-center' : ''}`}
          >
            <Wallet size={16} />
            {!sidebarCollapsed && (mode === 'DEMO' ? 'Demo Mode' : 'Real Mode')}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-white">Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-400">
              Balance: <span className="text-white font-medium">${(totalBalance + totalPnL).toLocaleString()}</span>
            </div>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg relative">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
              T
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Balance', value: `$${totalBalance.toLocaleString()}`, icon: Wallet, color: 'blue', change: '+2.4%', positive: true },
              { label: 'Total P/L', value: `${totalPnL >= 0 ? '+' : ''}$${totalPnL.toFixed(2)}`, icon: totalPnL >= 0 ? TrendingUp : TrendingDown, color: totalPnL >= 0 ? 'green' : 'red', change: `${totalPnL >= 0 ? '+' : ''}${((totalPnL / totalBalance) * 100).toFixed(2)}%`, positive: totalPnL >= 0 },
              { label: 'Active Bots', value: `${activeBots}/${bots.length}`, icon: Bot, color: 'purple', subtitle: `${bots.reduce((sum, b) => sum + b.totalProfit, 0).toFixed(2)} profit` },
              { label: 'AI Agents', value: `${activeAgents}/${agents.length}`, icon: Cpu, color: 'orange', subtitle: `${analyses.length} analyses today` },
            ].map((stat, i) => {
              const Icon = stat.icon;
              const colors: Record<string, string> = {
                blue: 'bg-blue-500/20 text-blue-400',
                green: 'bg-green-500/20 text-green-400',
                red: 'bg-red-500/20 text-red-400',
                purple: 'bg-purple-500/20 text-purple-400',
                orange: 'bg-orange-500/20 text-orange-400',
              };
              
              return (
                <div key={i} className="bg-neutral-800 rounded-xl p-5 border border-neutral-700 hover:border-neutral-600 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2 rounded-lg ${colors[stat.color]}`}>
                      <Icon size={18} />
                    </div>
                    {stat.change && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${stat.positive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {stat.change}
                      </span>
                    )}
                  </div>
                  <div className="text-gray-400 text-sm mb-1">{stat.label}</div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  {stat.subtitle && <div className="text-xs text-gray-500 mt-1">{stat.subtitle}</div>}
                </div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-neutral-800 rounded-xl p-5 border border-neutral-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Portfolio Performance</h3>
                <div className="flex gap-1">
                  {['1D', '1W', '1M', '3M', 'ALL'].map(tf => (
                    <button key={tf} className="px-2 py-1 text-xs text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
              <ReactECharts option={equityChartOption} style={{ height: 250 }} opts={{ renderer: 'canvas' }} />
            </div>

            <div className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
              <h3 className="text-white font-semibold mb-4">Asset Allocation</h3>
              <ReactECharts option={pieOption} style={{ height: 180 }} opts={{ renderer: 'canvas' }} />
              <div className="mt-4 space-y-2">
                {balances.map((b) => (
                  <div key={b.asset} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: b.asset === 'USDT' ? '#26A17B' : b.asset === 'BTC' ? '#F7931A' : '#627EEA' }} />
                      <span className="text-gray-400">{b.asset}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white">${b.usdValue.toLocaleString()}</span>
                      <span className={`text-xs ${b.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {b.change24h >= 0 ? '+' : ''}{b.change24h}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Recent Trades */}
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-neutral-700">
                <h3 className="text-white font-semibold">Recent Trades</h3>
                <Link href="/dashboard/trading" className="text-blue-400 text-sm hover:underline">View All</Link>
              </div>
              <div className="divide-y divide-neutral-700">
                {recentTrades.map((trade, i) => (
                  <div key={i} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${trade.side === 'BUY' ? 'bg-green-600/20' : 'bg-red-600/20'}`}>
                        {trade.side === 'BUY' ? <ArrowUpRight size={16} className="text-green-400" /> : <ArrowDownRight size={16} className="text-red-400" />}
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

            {/* AI Agents */}
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-neutral-700">
                <h3 className="text-white font-semibold">AI Agents</h3>
                <Link href="/dashboard/agents" className="text-blue-400 text-sm hover:underline">Manage</Link>
              </div>
              <div className="divide-y divide-neutral-700">
                {agents.slice(0, 3).map((agent) => (
                  <div key={agent.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${agent.status === 'ACTIVE' ? 'bg-green-600/20' : 'bg-gray-600/20'}`}>
                        <Cpu size={16} className={agent.status === 'ACTIVE' ? 'text-green-400' : 'text-gray-400'} />
                      </div>
                      <div>
                        <div className="text-white font-medium">{agent.name}</div>
                        <div className="text-gray-500 text-xs">{agent.type.replace('_', ' ')}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">{agent.accuracy}%</div>
                      <div className={`text-xs ${agent.status === 'ACTIVE' ? 'text-green-400' : 'text-gray-400'}`}>
                        {agent.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Positions */}
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-neutral-700">
                <h3 className="text-white font-semibold">Open Positions</h3>
                <span className="text-gray-500 text-sm">{positions.length} active</span>
              </div>
              <div className="divide-y divide-neutral-700">
                {positions.length > 0 ? positions.slice(0, 3).map((pos) => (
                  <div key={pos.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className={`px-2 py-0.5 text-xs rounded ${pos.side === 'LONG' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
                        {pos.side}
                      </div>
                      <div>
                        <div className="text-white font-medium">{pos.symbol}</div>
                        <div className="text-gray-500 text-xs">{pos.amount} @ ${pos.entryPrice.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-medium ${pos.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pos.unrealizedPnl >= 0 ? '+' : ''}${pos.unrealizedPnl.toFixed(2)}
                      </div>
                      <div className={`text-xs ${pos.unrealizedPnlPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pos.unrealizedPnlPercent >= 0 ? '+' : ''}{pos.unrealizedPnlPercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="p-8 text-center">
                    <Activity size={32} className="text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">No open positions</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}