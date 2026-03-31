'use client';

import { useState } from 'react';
import { AdvancedChart } from '@/components/charts/AdvancedChart';
import ReactECharts from 'echarts-for-react';
import { useChartStore } from '@/stores/chartStore';
import { useTradingStore } from '@/stores/tradingStore';
import { useAgentsStore } from '@/stores/agentsStore';
import Link from 'next/link';
import { 
  TrendingUp, LineChart, Bot, Copy, PieChart, Bell, Cpu, Settings,
  Search, Plus, RefreshCw, Maximize2, Filter, Globe, Wallet,
  Activity, BarChart3, ArrowUpRight, ArrowDownRight, Zap
} from 'lucide-react';

const TIMEFRAMES = ['1m', '5m', '15m', '30m', '1H', '4H', '1D', '1W', '1M'];

export default function TradingPage() {
  const { symbol, timeframe, setSymbol, setTimeframe } = useChartStore();
  const { mode, setMode, pairs, currentPair, setCurrentPair, positions } = useTradingStore();
  const { agents, analyses } = useAgentsStore();
  const [orderType, setOrderType] = useState<'LIMIT' | 'MARKET' | 'STOP_LIMIT'>('LIMIT');
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');

  const selectedPair = pairs.find(p => p.symbol === currentPair) || pairs[0];
  const activeAgents = agents.filter(a => a.status === 'ACTIVE');
  const latestAnalysis = analyses.find(a => a.symbol === currentPair);

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
          <TrendingUp className="text-white" size={18} />
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            { href: '/dashboard', icon: Activity, label: 'Dashboard' },
            { href: '/dashboard/trading', icon: LineChart, label: 'Trading', active: true },
            { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents' },
            { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
            { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade' },
            { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
              }`}
              title={item.label}
            >
              <item.icon size={18} />
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-2 w-full px-2">
          <Link href="/dashboard/settings" className="w-full aspect-square flex items-center justify-center rounded-xl text-gray-400 hover:bg-neutral-700 hover:text-white">
            <Settings size={18} />
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-12 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <select
                value={currentPair}
                onChange={(e) => setCurrentPair(e.target.value)}
                className="bg-neutral-700 text-white text-sm rounded-lg px-3 py-1.5 border-none"
              >
                {pairs.map(p => (
                  <option key={p.symbol} value={p.symbol}>{p.symbol}</option>
                ))}
              </select>
              <span className="text-white font-bold text-lg">${selectedPair?.price.toLocaleString()}</span>
              <span className={`text-sm ${selectedPair?.priceChangePercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {selectedPair?.priceChangePercent >= 0 ? '+' : ''}{selectedPair?.priceChangePercent}%
              </span>
            </div>
            
            <div className="h-6 w-px bg-neutral-700" />
            
            <div className="flex items-center gap-1 bg-neutral-700 rounded-lg p-0.5">
              {TIMEFRAMES.map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf as any)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    timeframe === tf ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMode(mode === 'DEMO' ? 'REAL' : 'DEMO')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                mode === 'DEMO' 
                  ? 'bg-orange-600/20 text-orange-400 border border-orange-600/30' 
                  : 'bg-green-600/20 text-green-400 border border-green-600/30'
              }`}
            >
              <Wallet size={14} />
              {mode === 'DEMO' ? 'Demo' : 'Real'}
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
              <RefreshCw size={16} />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
              <Maximize2 size={16} />
            </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Chart Area */}
          <div className="flex-1 flex flex-col min-w-0">
            <div className="flex-1 min-h-0 bg-neutral-900">
              <AdvancedChart />
            </div>
          </div>

          {/* Right Panel */}
          <div className="w-80 bg-neutral-800 border-l border-neutral-700 flex flex-col shrink-0">
            {/* Order Panel */}
            <div className="p-4 border-b border-neutral-700">
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setSide('BUY')}
                  className={`flex-1 py-2 rounded font-medium text-sm transition-colors ${side === 'BUY' ? 'bg-green-600 text-white' : 'bg-neutral-700 text-gray-400 hover:text-white'}`}
                >
                  BUY
                </button>
                <button
                  onClick={() => setSide('SELL')}
                  className={`flex-1 py-2 rounded font-medium text-sm transition-colors ${side === 'SELL' ? 'bg-red-600 text-white' : 'bg-neutral-700 text-gray-400 hover:text-white'}`}
                >
                  SELL
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex gap-2">
                  <select
                    value={orderType}
                    onChange={(e) => setOrderType(e.target.value as any)}
                    className="flex-1 bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none"
                  >
                    <option value="LIMIT">Limit</option>
                    <option value="MARKET">Market</option>
                    <option value="STOP_LIMIT">Stop Limit</option>
                  </select>
                  <select className="flex-1 bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none">
                    <option>GTC</option>
                    <option>IOC</option>
                    <option>FOK</option>
                  </select>
                </div>
                
                {orderType !== 'MARKET' && (
                  <input type="number" placeholder="Price" className="w-full bg-neutral-700 text-white text-sm rounded px-3 py-2 border-none" />
                )}
                <input type="number" placeholder="Amount" className="w-full bg-neutral-700 text-white text-sm rounded px-3 py-2 border-none" />
                
                <div className="grid grid-cols-4 gap-1">
                  {[25, 50, 75, 100].map(p => (
                    <button key={p} className="py-1 bg-neutral-700 text-gray-400 text-xs rounded hover:bg-neutral-600">{p}%</button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input type="number" placeholder="Stop Loss" className="bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none" />
                  <input type="number" placeholder="Take Profit" className="bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none" />
                </div>

                <button className={`w-full py-2.5 rounded font-medium text-sm ${side === 'BUY' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'} text-white`}>
                  {side} {currentPair.split('/')[0]}
                </button>
              </div>
            </div>

            {/* AI Analysis */}
            {latestAnalysis && (
              <div className="p-4 border-b border-neutral-700">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu size={14} className="text-purple-400" />
                  <span className="text-white font-medium text-sm">AI Analysis</span>
                  <span className="ml-auto text-xs text-gray-500">{latestAnalysis.confidence}%</span>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-medium mb-2 inline-block ${
                  latestAnalysis.signal === 'STRONG_BUY' || latestAnalysis.signal === 'BUY' ? 'bg-green-600/20 text-green-400' :
                  latestAnalysis.signal === 'SELL' || latestAnalysis.signal === 'STRONG_SELL' ? 'bg-red-600/20 text-red-400' :
                  'bg-gray-600/20 text-gray-400'
                }`}>
                  {latestAnalysis.signal}
                </div>
                <p className="text-gray-400 text-xs line-clamp-3">{latestAnalysis.reasoning}</p>
              </div>
            )}

            {/* Positions */}
            <div className="flex-1 overflow-y-auto p-4">
              <h3 className="text-white font-medium text-sm mb-3">Open Positions ({positions.length})</h3>
              {positions.length > 0 ? (
                <div className="space-y-2">
                  {positions.map(pos => (
                    <div key={pos.id} className="bg-neutral-700 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.5 text-xs rounded ${pos.side === 'LONG' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
                            {pos.side}
                          </span>
                          <span className="text-white text-sm">{pos.symbol}</span>
                        </div>
                        <span className={`text-sm font-medium ${pos.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {pos.unrealizedPnl >= 0 ? '+' : ''}${pos.unrealizedPnl.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Entry: ${pos.entryPrice.toLocaleString()}</span>
                        <span>Size: {pos.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Activity size={32} className="text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">No open positions</p>
                </div>
              )}
            </div>

            {/* Market Stats */}
            <div className="p-3 border-t border-neutral-700 bg-neutral-800">
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <div className="text-gray-500">24h Vol</div>
                  <div className="text-white font-medium">{selectedPair ? `${(selectedPair.volume24h / 1000).toFixed(1)}K` : '-'}</div>
                </div>
                <div>
                  <div className="text-gray-500">24h High</div>
                  <div className="text-green-400 font-medium">${selectedPair?.high24h.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-gray-500">24h Low</div>
                  <div className="text-red-400 font-medium">${selectedPair?.low24h.toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}