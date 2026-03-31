'use client';

import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTradingStore } from '@/stores/tradingStore';
import { useBotsStore } from '@/stores/botsStore';
import { 
  Wallet, TrendingUp, TrendingDown, PieChart, BarChart3, 
  Calendar, Download, RefreshCw, ArrowUpRight, ArrowDownRight,
  DollarSign, Percent, Activity, Target, Shield
} from 'lucide-react';

export default function AdvancedPortfolioPage() {
  const { mode, positions } = useTradingStore();
  const { bots } = useBotsStore();
  const [timeRange, setTimeRange] = useState('1M');
  const [viewAsset, setViewAsset] = useState<'all' | 'spot' | 'futures'>('all');

  const demoBalance = 10000;
  const realBalance = 5000;
  const balance = mode === 'DEMO' ? demoBalance : realBalance;
  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
  const botProfit = bots.reduce((sum, b) => sum + b.totalProfit, 0);
  const totalProfit = totalPnL + botProfit;

  const assets = [
    { symbol: 'BTC', name: 'Bitcoin', amount: 0.05, value: 2261.73, allocation: 45, color: '#F7931A', change: 2.45 },
    { symbol: 'ETH', name: 'Ethereum', amount: 1.2, value: 1881.44, allocation: 36, color: '#627EEA', change: 1.89 },
    { symbol: 'SOL', name: 'Solana', amount: 15, value: 900.00, allocation: 18, color: '#00FFA3', change: -1.23 },
    { symbol: 'USDT', name: 'Tether', amount: 100, value: 100.00, allocation: 1, color: '#26A17B', change: 0.01 },
  ];

  const transactions = [
    { type: 'buy', asset: 'BTC', amount: 0.01, price: 45000, total: 450, time: '2 hours ago', status: 'completed' },
    { type: 'sell', asset: 'ETH', amount: 0.5, price: 2400, total: 1200, time: '5 hours ago', status: 'completed' },
    { type: 'buy', asset: 'SOL', amount: 10, price: 120, total: 1200, time: '1 day ago', status: 'completed' },
    { type: 'buy', asset: 'BNB', amount: 2, price: 310, total: 620, time: '2 days ago', status: 'completed' },
    { type: 'sell', asset: 'BTC', amount: 0.02, price: 45500, total: 910, time: '3 days ago', status: 'completed' },
  ];

  const equityCurve = [
    { time: '2024-01', value: 10000 },
    { time: '2024-02', value: 10200 },
    { time: '2024-03', value: 10150 },
    { time: '2024-04', value: 10400 },
    { time: '2024-05', value: 10600 },
    { time: '2024-06', value: 10500 },
    { time: '2024-07', value: 10800 },
    { time: '2024-08', value: 11000 },
    { time: '2024-09', value: 11200 },
    { time: '2024-10', value: 11100 },
    { time: '2024-11', value: 11500 },
    { time: '2024-12', value: 11800 },
  ];

  const pieChartOption = {
    series: [{
      type: 'pie',
      radius: ['50%', '75%'],
      center: ['50%', '50%'],
      data: assets.map(a => ({
        value: a.value,
        name: a.symbol,
        itemStyle: { color: a.color }
      })),
      label: { show: false },
      emphasis: {
        label: { show: false },
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }],
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(30, 30, 30, 0.95)',
      borderColor: '#333',
      textStyle: { color: '#fff' },
      formatter: '{b}: ${c} ({d}%)'
    }
  };

  const lineChartOption = {
    grid: { left: 50, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: 'category',
      data: equityCurve.map(e => e.time),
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
      data: equityCurve.map(e => e.value),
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
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(30, 30, 30, 0.95)',
      borderColor: '#333',
      textStyle: { color: '#fff' }
    }
  };

  const statsCards = [
    { label: 'Total Balance', value: `$${balance.toLocaleString()}`, icon: Wallet, color: 'blue', change: '+2.4%', positive: true },
    { label: 'Total P/L', value: `${totalProfit >= 0 ? '+' : ''}$${totalProfit.toFixed(2)}`, icon: totalProfit >= 0 ? TrendingUp : TrendingDown, color: totalProfit >= 0 ? 'green' : 'red', change: `${((totalProfit / balance) * 100).toFixed(2)}%`, positive: totalProfit >= 0 },
    { label: 'Spot Trading', value: `$${(balance * 0.7).toLocaleString()}`, icon: DollarSign, color: 'purple', change: '70% of portfolio' },
    { label: 'Bot Trading', value: `$${(balance * 0.3).toLocaleString()}`, icon: Target, color: 'orange', change: '30% of portfolio' },
  ];

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
          <PieChart className="text-white" size={24} />
        </div>

        <nav className="space-y-2 w-full px-2">
          {[
            { icon: PieChart, active: true, label: 'Portfolio' },
            { icon: BarChart3, active: false, label: 'Analytics' },
            { icon: Calendar, active: false, label: 'History' },
            { icon: TrendingUp, active: false, label: 'Reports' },
            { icon: Download, active: false, label: 'Export' },
            { icon: Shield, active: false, label: 'Risk' },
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
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-xl font-bold text-white">Portfolio</h1>
            <p className="text-xs text-gray-500">Track your assets and performance</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-neutral-700 rounded-lg p-1">
              {(['1D', '1W', '1M', '3M', '1Y', 'ALL'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeRange(tf)}
                  className={`px-3 py-1 text-xs rounded transition-colors ${
                    timeRange === tf 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <RefreshCw size={18} />
            </button>
            
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Download size={18} />
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 px-6 py-4 bg-neutral-800/50 border-b border-neutral-700 shrink-0">
          {statsCards.map((stat, i) => {
            const Icon = stat.icon;
            const colorClasses: Record<string, string> = {
              blue: 'bg-blue-500/20 text-blue-400',
              green: 'bg-green-500/20 text-green-400',
              red: 'bg-red-500/20 text-red-400',
              purple: 'bg-purple-500/20 text-purple-400',
              orange: 'bg-orange-500/20 text-orange-400',
            };
            
            return (
              <div key={i} className="flex items-center gap-3 p-4 bg-neutral-800 rounded-xl border border-neutral-700">
                <div className={`p-2.5 rounded-lg ${colorClasses[stat.color]}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                  <div className="text-white font-bold text-lg">{stat.value}</div>
                  {stat.change && (
                    <div className={`text-xs ${stat.positive ? 'text-green-400' : stat.positive === false ? 'text-red-400' : 'text-gray-500'}`}>
                      {stat.change}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Equity Curve */}
            <div className="lg:col-span-2 bg-neutral-800 rounded-xl border border-neutral-700 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Equity Curve</h3>
                <div className="flex items-center gap-4 text-sm">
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
              <ReactECharts 
                option={lineChartOption}
                style={{ height: 250 }}
                opts={{ renderer: 'canvas' }}
              />
            </div>

            {/* Asset Allocation */}
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-5">
              <h3 className="text-white font-semibold mb-4">Asset Allocation</h3>
              <ReactECharts 
                option={pieChartOption}
                style={{ height: 200 }}
                opts={{ renderer: 'canvas' }}
              />
              <div className="mt-4 space-y-2">
                {assets.map((asset) => (
                  <div key={asset.symbol} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: asset.color }} />
                      <span className="text-gray-400">{asset.symbol}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white">${asset.value.toLocaleString()}</span>
                      <span className="text-gray-500">{asset.allocation}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Holdings Table */}
          <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-neutral-700">
              <h3 className="text-white font-semibold">Holdings</h3>
              <div className="flex items-center gap-2">
                {(['all', 'spot', 'futures'] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setViewAsset(v)}
                    className={`px-3 py-1 text-xs rounded transition-colors ${
                      viewAsset === v 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {v === 'all' ? 'All' : v === 'spot' ? 'Spot' : 'Futures'}
                  </button>
                ))}
              </div>
            </div>
            
            <table className="w-full">
              <thead className="bg-neutral-750">
                <tr className="text-left text-gray-500 text-xs">
                  <th className="p-4">Asset</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">24h Change</th>
                  <th className="p-4">Holdings</th>
                  <th className="p-4">Value</th>
                  <th className="p-4">Allocation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-700">
                {assets.map((asset) => (
                  <tr key={asset.symbol} className="hover:bg-neutral-750">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: asset.color }}>
                          {asset.symbol.charAt(0)}
                        </div>
                        <div>
                          <div className="text-white font-medium">{asset.name}</div>
                          <div className="text-gray-500 text-xs">{asset.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-white">
                      ${asset.value / asset.amount}
                    </td>
                    <td className="p-4">
                      <span className={`flex items-center gap-1 ${asset.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {asset.change >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {asset.change >= 0 ? '+' : ''}{asset.change}%
                      </span>
                    </td>
                    <td className="p-4 text-white">{asset.amount}</td>
                    <td className="p-4 text-white font-medium">${asset.value.toLocaleString()}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-neutral-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full"
                            style={{ width: `${asset.allocation}%`, backgroundColor: asset.color }}
                          />
                        </div>
                        <span className="text-gray-400 text-sm">{asset.allocation}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Recent Transactions */}
          <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-neutral-700">
              <h3 className="text-white font-semibold">Recent Transactions</h3>
              <button className="text-blue-400 text-sm hover:underline">View All</button>
            </div>
            
            <table className="w-full">
              <thead className="bg-neutral-750">
                <tr className="text-left text-gray-500 text-xs">
                  <th className="p-4">Type</th>
                  <th className="p-4">Asset</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Time</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-700">
                {transactions.map((tx, i) => (
                  <tr key={i} className="hover:bg-neutral-750">
                    <td className="p-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        tx.type === 'buy' 
                          ? 'bg-green-600/20 text-green-400' 
                          : 'bg-red-600/20 text-red-400'
                      }`}>
                        {tx.type === 'buy' ? 'Buy' : 'Sell'}
                      </span>
                    </td>
                    <td className="p-4 text-white font-medium">{tx.asset}</td>
                    <td className="p-4 text-white">{tx.amount}</td>
                    <td className="p-4 text-gray-400">${tx.price.toLocaleString()}</td>
                    <td className="p-4 text-white font-medium">${tx.total.toLocaleString()}</td>
                    <td className="p-4 text-gray-500 text-sm">{tx.time}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-600/20 text-green-400">
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Risk Management */}
          <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-5">
            <h3 className="text-white font-semibold mb-4">Risk Metrics</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Percent size={16} className="text-blue-400" />
                  <span className="text-gray-400 text-sm">Portfolio Beta</span>
                </div>
                <div className="text-2xl font-bold text-white">1.25</div>
                <div className="text-xs text-gray-500">vs BTC</div>
              </div>
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity size={16} className="text-purple-400" />
                  <span className="text-gray-400 text-sm">Sharpe Ratio</span>
                </div>
                <div className="text-2xl font-bold text-white">1.85</div>
                <div className="text-xs text-gray-500">Risk-adjusted</div>
              </div>
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown size={16} className="text-red-400" />
                  <span className="text-gray-400 text-sm">Max Drawdown</span>
                </div>
                <div className="text-2xl font-bold text-red-400">-8.5%</div>
                <div className="text-xs text-gray-500">All time</div>
              </div>
              <div className="bg-neutral-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield size={16} className="text-green-400" />
                  <span className="text-gray-400 text-sm">VaR (95%)</span>
                </div>
                <div className="text-2xl font-bold text-white">$420</div>
                <div className="text-xs text-gray-500">Daily risk</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}