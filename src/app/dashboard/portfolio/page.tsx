'use client';

import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTradingStore } from '@/stores/tradingStore';
import { useBotsStore } from '@/stores/botsStore';
import Link from 'next/link';
import { 
  TrendingUp, Cpu, Copy, PieChart, Settings, Activity, BarChart3,
  Globe, Bot, DollarSign, Target, Shield, ArrowUpRight, ArrowDownRight,
  Download, RefreshCw, Calendar
} from 'lucide-react';

export default function PortfolioPage() {
  const { balances, positions } = useTradingStore();
  const { bots } = useBotsStore();
  const [timeRange, setTimeRange] = useState('1M');

  const totalBalance = balances.reduce((sum, b) => sum + b.usdValue, 0);
  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
  const botProfit = bots.reduce((sum, b) => sum + b.totalProfit, 0);

  const equityCurve = [10000, 10200, 10150, 10400, 10600, 10500, 10800, 11000, 11200, 11100, 11500, 11800, 12000];

  const equityChartOption = {
    grid: { left: 50, right: 20, top: 20, bottom: 30 },
    xAxis: { type: 'category' as const, data: equityCurve.map((_, i) => `Day ${i + 1}`), axisLine: { lineStyle: { color: '#333' } }, axisLabel: { color: '#666', fontSize: 10 } },
    yAxis: { type: 'value' as const, axisLine: { lineStyle: { color: '#333' } }, axisLabel: { color: '#666', fontSize: 10 }, splitLine: { lineStyle: { color: '#222' } } },
    series: [{ type: 'line' as const, data: equityCurve, smooth: true as const, showSymbol: false as const, lineStyle: { color: '#22C55E', width: 2 }, areaStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#22C55E40' }, { offset: 1, color: '#22C55E00' }] } } }],
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(30, 30, 30, 0.95)', borderColor: '#333', textStyle: { color: '#fff' } }
  };

  const pieOption = {
    series: [{ type: 'pie' as const, radius: ['50%', '75%'], data: balances.map(b => ({ value: b.usdValue, name: b.asset, itemStyle: { color: b.asset === 'USDT' ? '#26A17B' : b.asset === 'BTC' ? '#F7931A' : '#627EEA' } })), label: { show: false as const } }],
    tooltip: { trigger: 'item' as const, backgroundColor: 'rgba(30, 30, 30, 0.95)', borderColor: '#333', textStyle: { color: '#fff' } }
  };

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-6">
          <PieChart className="text-white" size={18} />
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            { href: '/dashboard', icon: Activity, label: 'Dashboard' },
            { href: '/dashboard/trading', icon: TrendingUp, label: 'Trading' },
            { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents' },
            { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
            { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade' },
            { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio', active: true },
          ].map((item) => (
            <Link key={item.href} href={item.href}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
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
            <h1 className="text-lg font-bold text-white">Portfolio</h1>
            <p className="text-xs text-gray-500">Track your assets and performance</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-neutral-700 rounded-lg p-1">
              {['1D', '1W', '1M', '3M', 'ALL'].map(tf => (
                <button key={tf} onClick={() => setTimeRange(tf)} className={`px-3 py-1 text-xs rounded transition-colors ${timeRange === tf ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}>{tf}</button>
              ))}
            </div>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg"><RefreshCw size={18} /></button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg"><Download size={18} /></button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 px-6 py-4 bg-neutral-800/50 border-b border-neutral-700 shrink-0">
          {[
            { label: 'Total Balance', value: `$${totalBalance.toLocaleString()}`, icon: DollarSign, color: 'blue' },
            { label: 'Total P/L', value: `${totalPnL >= 0 ? '+' : ''}$${totalPnL.toFixed(2)}`, icon: totalPnL >= 0 ? TrendingUp : Activity, color: totalPnL >= 0 ? 'green' : 'red' },
            { label: 'Bot Profit', value: `$${botProfit.toFixed(2)}`, icon: Bot, color: 'purple' },
            { label: 'Active Positions', value: positions.length.toString(), icon: Target, color: 'orange' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            const colors: Record<string, string> = { blue: 'bg-blue-500/20 text-blue-400', green: 'bg-green-500/20 text-green-400', red: 'bg-red-500/20 text-red-400', purple: 'bg-purple-500/20 text-purple-400', orange: 'bg-orange-500/20 text-orange-400' };
            return (
              <div key={i} className="flex items-center gap-3 p-4 bg-neutral-800 rounded-xl border border-neutral-700">
                <div className={`p-2 rounded-lg ${colors[stat.color]}`}><Icon size={18} /></div>
                <div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                  <div className="text-white font-bold text-lg">{stat.value}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-neutral-800 rounded-xl p-5 border border-neutral-700">
              <h3 className="text-white font-semibold mb-4">Equity Curve</h3>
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

          {/* Holdings */}
          <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-neutral-700">
              <h3 className="text-white font-semibold">Holdings</h3>
            </div>
            <table className="w-full">
              <thead className="bg-neutral-750">
                <tr className="text-left text-gray-500 text-xs">
                  <th className="p-4">Asset</th>
                  <th className="p-4">Holdings</th>
                  <th className="p-4">Value</th>
                  <th className="p-4">24h Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-700">
                {balances.map((b) => (
                  <tr key={b.asset} className="hover:bg-neutral-750">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: b.asset === 'USDT' ? '#26A17B' : b.asset === 'BTC' ? '#F7931A' : '#627EEA' }}>
                          {b.asset.charAt(0)}
                        </div>
                        <span className="text-white font-medium">{b.asset}</span>
                      </div>
                    </td>
                    <td className="p-4 text-white">{b.free}</td>
                    <td className="p-4 text-white font-medium">${b.usdValue.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`flex items-center gap-1 ${b.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {b.change24h >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {b.change24h >= 0 ? '+' : ''}{b.change24h}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}