'use client';

import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { Play, Settings, Download, FileText, TrendingUp, TrendingDown, BarChart2, RefreshCw, Zap } from 'lucide-react';

export default function AdvancedBacktestPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [strategy, setStrategy] = useState('RSI');
  const [pair, setPair] = useState('BTC/USDT');
  const [timeframe, setTimeframe] = useState('1H');
  const [period, setPeriod] = useState('6M');

  const results = isRunning ? null : {
    totalTrades: 156,
    profitFactor: 2.4,
    maxDrawdown: -12.5,
    winRate: 68,
    totalProfit: 3450,
    avgProfit: 45.2,
    avgLoss: -18.5,
    bestTrade: 320,
    worstTrade: -85,
    sharpeRatio: 1.8,
    sortinoRatio: 2.1,
    calmarRatio: 1.5,
    tradesPerDay: 2.3,
  };

  const equityCurve = results ? [
    10000, 10200, 10100, 10400, 10350, 10600, 10800, 10700, 11000, 11200, 11100, 11500, 11800
  ] : [];

  const drawdownCurve = results ? [
    0, -1, -2, -1, -3, -2, -4, -6, -5, -4, -8, -10, -12
  ] : [];

  const tradesDistribution = results ? [
    { name: 'Winners', value: 68, color: '#22C55E' },
    { name: 'Losers', value: 32, color: '#EF4444' },
  ] : [];

  const option = {
    tooltip: { trigger: 'axis' as const },
    legend: { show: false },
    grid: { left: 50, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: 'category' as const,
      data: equityCurve.map((_, i) => `Day ${i + 1}`),
      axisLine: { lineStyle: { color: '#333' } },
      axisLabel: { color: '#666', fontSize: 10 }
    },
    yAxis: {
      type: 'value' as const,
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
          type: 'linear' as const,
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#22C55E40' },
            { offset: 1, color: '#22C55E00' }
          ]
        }
      }
    }],
  };

  const runBacktest = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
    }, 3000);
  };

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
          <TrendingUp className="text-white" size={24} />
        </div>

        <nav className="space-y-2 w-full px-2">
          {[
            { icon: TrendingUp, active: true, label: 'Backtest' },
            { icon: BarChart2, active: false, label: 'Optimize' },
            { icon: FileText, active: false, label: 'Reports' },
            { icon: Download, active: false, label: 'Export' },
            { icon: Settings, active: false, label: 'Settings' },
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
            <h1 className="text-xl font-bold text-white">Backtesting</h1>
            <p className="text-xs text-gray-500">Test and optimize your trading strategies</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <Download size={18} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <FileText size={18} />
            </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Settings Panel */}
          <div className="w-80 bg-neutral-800 border-r border-neutral-700 p-4 space-y-4 shrink-0 overflow-y-auto">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Trading Pair</label>
              <select 
                value={pair} 
                onChange={(e) => setPair(e.target.value)}
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              >
                <option>BTC/USDT</option>
                <option>ETH/USDT</option>
                <option>SOL/USDT</option>
                <option>BNB/USDT</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Timeframe</label>
              <select 
                value={timeframe} 
                onChange={(e) => setTimeframe(e.target.value)}
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              >
                <option>1m</option>
                <option>5m</option>
                <option>15m</option>
                <option>1H</option>
                <option>4H</option>
                <option>1D</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Period</label>
              <select 
                value={period} 
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              >
                <option>1M</option>
                <option>3M</option>
                <option>6M</option>
                <option>1Y</option>
                <option>2Y</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Strategy</label>
              <select 
                value={strategy} 
                onChange={(e) => setStrategy(e.target.value)}
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              >
                <option>RSI Oversold/Overbought</option>
                <option>MA Crossover</option>
                <option>MACD Signal</option>
                <option>Bollinger Bands</option>
                <option>Custom Strategy</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Initial Capital</label>
              <input 
                type="number" 
                defaultValue="10000"
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Position Size (%)</label>
              <input 
                type="number" 
                defaultValue="10"
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Stop Loss (%)</label>
              <input 
                type="number" 
                defaultValue="2"
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Take Profit (%)</label>
              <input 
                type="number" 
                defaultValue="3"
                className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2.5 border-none"
              />
            </div>

            <button 
              onClick={runBacktest}
              disabled={isRunning}
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 disabled:opacity-50"
            >
              {isRunning ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play size={18} />
                  Run Backtest
                </>
              )}
            </button>
          </div>

          {/* Results Panel */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {results ? (
              <>
                {/* Key Metrics */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-neutral-800 rounded-xl p-4 border border-neutral-700">
                    <div className="text-gray-500 text-xs mb-1">Total Trades</div>
                    <div className="text-2xl font-bold text-white">{results.totalTrades}</div>
                  </div>
                  <div className="bg-neutral-800 rounded-xl p-4 border border-neutral-700">
                    <div className="text-gray-500 text-xs mb-1">Win Rate</div>
                    <div className="text-2xl font-bold text-green-400">{results.winRate}%</div>
                  </div>
                  <div className="bg-neutral-800 rounded-xl p-4 border border-neutral-700">
                    <div className="text-gray-500 text-xs mb-1">Profit Factor</div>
                    <div className="text-2xl font-bold text-blue-400">{results.profitFactor}</div>
                  </div>
                  <div className="bg-neutral-800 rounded-xl p-4 border border-neutral-700">
                    <div className="text-gray-500 text-xs mb-1">Max Drawdown</div>
                    <div className="text-2xl font-bold text-red-400">{results.maxDrawdown}%</div>
                  </div>
                </div>

                {/* Equity Curve */}
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-5">
                  <h3 className="text-white font-semibold mb-4">Equity Curve</h3>
                  <ReactECharts 
                    option={option}
                    style={{ height: 300 }}
                    opts={{ renderer: 'canvas' }}
                  />
                </div>

                {/* Detailed Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-5">
                    <h3 className="text-white font-semibold mb-4">Profit Statistics</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Total Profit', value: `+$${results.totalProfit}`, color: 'green' },
                        { label: 'Average Profit', value: `+$${results.avgProfit}`, color: 'green' },
                        { label: 'Average Loss', value: `-$${Math.abs(results.avgLoss)}`, color: 'red' },
                        { label: 'Best Trade', value: `+$${results.bestTrade}`, color: 'green' },
                        { label: 'Worst Trade', value: `-$${Math.abs(results.worstTrade)}`, color: 'red' },
                        { label: 'Trades per Day', value: results.tradesPerDay, color: 'white' },
                      ].map((stat, i) => (
                        <div key={i} className="flex justify-between">
                          <span className="text-gray-500 text-sm">{stat.label}</span>
                          <span className={`font-semibold ${stat.color === 'green' ? 'text-green-400' : stat.color === 'red' ? 'text-red-400' : 'text-white'}`}>
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-5">
                    <h3 className="text-white font-semibold mb-4">Risk Metrics</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Sharpe Ratio', value: results.sharpeRatio, color: 'blue' },
                        { label: 'Sortino Ratio', value: results.sortinoRatio, color: 'purple' },
                        { label: 'Calmar Ratio', value: results.calmarRatio, color: 'orange' },
                        { label: 'Max Drawdown', value: `${results.maxDrawdown}%`, color: 'red' },
                        { label: 'Risk/Reward Ratio', value: '1:2.4', color: 'white' },
                        { label: 'Expectancy', value: `$${(results.avgProfit * results.winRate / 100 - results.avgLoss * (100 - results.winRate) / 100).toFixed(2)}`, color: 'green' },
                      ].map((metric, i) => (
                        <div key={i} className="flex justify-between">
                          <span className="text-gray-500 text-sm">{metric.label}</span>
                          <span className={`font-semibold ${metric.color === 'green' ? 'text-green-400' : metric.color === 'red' ? 'text-red-400' : metric.color === 'blue' ? 'text-blue-400' : metric.color === 'purple' ? 'text-purple-400' : metric.color === 'orange' ? 'text-orange-400' : 'text-white'}`}>
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Monthly Distribution */}
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-5">
                  <h3 className="text-white font-semibold mb-4">Win/Loss Distribution</h3>
                  <ReactECharts 
                    option={{
                      series: [{
                        type: 'pie',
                        radius: ['40%', '70%'],
                        data: tradesDistribution,
                        label: { show: true, formatter: '{b}: {c}%' }
                      }],
                      tooltip: { trigger: 'item' }
                    }}
                    style={{ height: 250 }}
                    opts={{ renderer: 'canvas' }}
                  />
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <BarChart2 size={64} className="text-gray-600 mb-4" />
                <h3 className="text-white text-xl font-medium mb-2">Ready to Backtest</h3>
                <p className="text-gray-500 mb-6">Configure your settings and run the backtest</p>
                <button 
                  onClick={runBacktest}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium"
                >
                  <Zap size={18} /> Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}