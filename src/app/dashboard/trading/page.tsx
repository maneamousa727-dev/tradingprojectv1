'use client';

import { useState } from 'react';
import { useChartStore } from '@/stores/chartStore';
import { useTradingStore } from '@/stores/tradingStore';
import { useBotsStore } from '@/stores/botsStore';
import { AdvancedChart } from '@/components/charts/AdvancedChart';
import { 
  TrendingUp, TrendingDown, Wallet, Bot, Activity, BarChart3, 
  Settings, Bell, Search, Filter, RefreshCw, Maximize2, MoreHorizontal,
  ChevronDown, ChevronUp, Star, Download, Upload, Plus, Play, Pause, Square, Trash2
} from 'lucide-react';

const SYMBOLS = [
  { symbol: 'BTC/USDT', name: 'Bitcoin', price: 45234.56, change: 2.45, volume: '1.2B' },
  { symbol: 'ETH/USDT', name: 'Ethereum', price: 2456.78, change: 1.89, volume: '890M' },
  { symbol: 'SOL/USDT', name: 'Solana', price: 123.45, change: -1.23, volume: '456M' },
  { symbol: 'BNB/USDT', name: 'BNB', price: 312.67, change: 0.78, volume: '234M' },
  { symbol: 'XRP/USDT', name: 'Ripple', price: 0.5678, change: 3.21, volume: '178M' },
];

const TIMEFRAMES = ['1m', '5m', '15m', '30m', '1H', '4H', '1D', '1W', '1M'];

export default function TradingDashboard() {
  const { symbol, timeframe, setSymbol, setTimeframe } = useChartStore();
  const { mode, positions, trades, setMode } = useTradingStore();
  const { bots, startBot, stopBot, pauseBot } = useBotsStore();
  
  const [showChart, setShowChart] = useState(true);
  const [orderBook, setOrderBook] = useState(true);
  const [selectedSymbol, setSelectedSymbol] = useState(SYMBOLS[0]);

  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
  const activeBots = bots.filter(b => b.status === 'RUNNING').length;
  const demoBalance = 10000;
  const realBalance = 5000;

  const formatPrice = (price: number) => {
    if (price > 1000) return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (price > 1) return price.toFixed(2);
    return price.toFixed(4);
  };

  return (
    <div className="h-screen bg-neutral-900 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={18} />
            </div>
            <span className="text-white font-bold text-lg">TradeFlow Pro</span>
            <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded">MAX</span>
          </div>
          
          <div className="flex items-center gap-1 ml-6">
            {['Dashboard', 'Trading', 'Bots', 'Portfolio', 'Signals'].map((item, i) => (
              <button 
                key={item}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  i === 1 ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-neutral-700'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMode(mode === 'DEMO' ? 'REAL' : 'DEMO')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm font-medium transition-colors ${
              mode === 'DEMO' 
                ? 'bg-orange-600/20 text-orange-400 border border-orange-600/50 hover:bg-orange-600/30' 
                : 'bg-green-600/20 text-green-400 border border-green-600/50 hover:bg-green-600/30'
            }`}
          >
            <Wallet size={14} />
            {mode === 'DEMO' ? 'Demo' : 'Real'}
            <span className="text-xs opacity-60">${mode === 'DEMO' ? demoBalance.toLocaleString() : realBalance.toLocaleString()}</span>
          </button>

          <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
            <Bell size={18} />
          </button>
          
          <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-700 rounded">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
              ت
            </div>
            <span className="text-white text-sm">Trader</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Symbol List */}
        <div className="w-56 bg-neutral-800 border-r border-neutral-700 flex flex-col shrink-0">
          <div className="p-3 border-b border-neutral-700">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search..."
                className="w-full bg-neutral-700 text-white rounded pl-9 pr-3 py-2 text-sm border-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {SYMBOLS.map((sym) => (
              <button
                key={sym.symbol}
                onClick={() => setSelectedSymbol(sym)}
                className={`w-full p-3 flex items-center justify-between border-b border-neutral-700/50 hover:bg-neutral-700 transition-colors ${
                  selectedSymbol.symbol === sym.symbol ? 'bg-blue-600/20 border-l-2 border-l-blue-500' : ''
                }`}
              >
                <div className="text-left">
                  <div className="text-white font-medium text-sm">{sym.symbol}</div>
                  <div className="text-gray-500 text-xs">{sym.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-white text-sm">${formatPrice(sym.price)}</div>
                  <div className={`text-xs ${sym.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {sym.change >= 0 ? '+' : ''}{sym.change}%
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="p-3 border-t border-neutral-700">
            <button className="w-full flex items-center justify-center gap-2 py-2 bg-neutral-700 hover:bg-neutral-600 text-white rounded text-sm">
              <Plus size={14} /> Add Symbol
            </button>
          </div>
        </div>

        {/* Center - Chart */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Chart Toolbar */}
          <div className="h-12 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-white font-bold text-lg">{selectedSymbol.symbol}</span>
                <span className="text-green-400 text-lg font-medium">${formatPrice(selectedSymbol.price)}</span>
                <span className={`text-sm ${selectedSymbol.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {selectedSymbol.change >= 0 ? '+' : ''}{selectedSymbol.change}%
                </span>
              </div>
              
              <div className="h-6 w-px bg-neutral-700" />
              
              <div className="flex items-center gap-1 bg-neutral-700 rounded p-0.5">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-2 py-1 text-xs rounded transition-colors ${
                      timeframe === tf 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-400 hover:text-white hover:bg-neutral-600'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="Indicators">
                <BarChart3 size={16} />
              </button>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="Draw Tools">
                <Filter size={16} />
              </button>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="Fullscreen">
                <Maximize2 size={16} />
              </button>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" title="Settings">
                <Settings size={16} />
              </button>
              <button 
                className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded" 
                onClick={() => setShowChart(!showChart)}
                title="Toggle Chart"
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </div>

          {/* Chart Area */}
          <div className="flex-1 min-h-0 bg-neutral-900">
            {showChart && <AdvancedChart />}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-neutral-800 border-l border-neutral-700 flex flex-col shrink-0">
          {/* Tabs */}
          <div className="flex border-b border-neutral-700 shrink-0">
            {['Orders', 'Positions', 'Bots', 'Trades'].map((tab, i) => (
              <button
                key={tab}
                className={`flex-1 py-3 text-xs font-medium transition-colors ${
                  i === 0 ? 'text-blue-500 border-b-2 border-blue-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Order Panel */}
          <div className="p-3 border-b border-neutral-700 shrink-0">
            <div className="flex gap-2 mb-3">
              <button className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm font-medium">
                BUY
              </button>
              <button className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm font-medium">
                SELL
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex gap-2">
                <select className="flex-1 bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none">
                  <option>Limit</option>
                  <option>Market</option>
                  <option>Stop Limit</option>
                </select>
                <select className="flex-1 bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none">
                  <option>GTC</option>
                  <option>IOC</option>
                  <option>FOK</option>
                </select>
              </div>
              
              <input 
                type="number" 
                placeholder="Price"
                className="w-full bg-neutral-700 text-white text-sm rounded px-3 py-2 border-none focus:ring-1 focus:ring-blue-500"
              />
              <input 
                type="number" 
                placeholder="Amount"
                className="w-full bg-neutral-700 text-white text-sm rounded px-3 py-2 border-none focus:ring-1 focus:ring-blue-500"
              />
              
              <div className="grid grid-cols-4 gap-1">
                {[25, 50, 75, 100].map(p => (
                  <button key={p} className="py-1 bg-neutral-700 text-gray-400 text-xs rounded hover:bg-neutral-600">
                    {p}%
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input 
                  type="number" 
                  placeholder="Stop Loss"
                  className="bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none focus:ring-1 focus:ring-red-500"
                />
                <input 
                  type="number" 
                  placeholder="Take Profit"
                  className="bg-neutral-700 text-white text-sm rounded px-2 py-1.5 border-none focus:ring-1 focus:ring-green-500"
                />
              </div>

              <div className="bg-neutral-700 rounded p-2 flex justify-between text-sm">
                <span className="text-gray-400">Total:</span>
                <span className="text-white font-medium">$0.00</span>
              </div>

              <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium">
                Place Order
              </button>
            </div>
          </div>

          {/* Positions & Bots */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {/* Active Positions */}
            {positions.length > 0 ? (
              positions.map((pos) => (
                <div key={pos.id} className="bg-neutral-700 rounded p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 text-xs rounded ${
                        pos.side === 'LONG' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
                      }`}>
                        {pos.side}
                      </span>
                      <span className="text-white text-sm">{pos.symbol}</span>
                    </div>
                    <button className="text-gray-400 hover:text-white">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500">Entry:</span>
                      <span className="text-white ml-1">${pos.entryPrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Current:</span>
                      <span className="text-white ml-1">${pos.currentPrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Amount:</span>
                      <span className="text-white ml-1">{pos.amount}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">P/L:</span>
                      <span className={`ml-1 ${pos.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pos.unrealizedPnl >= 0 ? '+' : ''}${pos.unrealizedPnl.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Activity size={32} className="text-gray-600 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">No active positions</p>
              </div>
            )}

            {/* Active Bots */}
            {bots.filter(b => b.status === 'RUNNING').map((bot) => (
              <div key={bot.id} className="bg-neutral-700 rounded p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Bot size={14} className="text-purple-400" />
                    <span className="text-white text-sm">{bot.name}</span>
                  </div>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => pauseBot(bot.id)}
                      className="p-1 text-gray-400 hover:text-yellow-400"
                    >
                      <Pause size={12} />
                    </button>
                    <button 
                      onClick={() => stopBot(bot.id)}
                      className="p-1 text-gray-400 hover:text-red-400"
                    >
                      <Square size={12} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">{bot.symbol}</span>
                  <span className={`${bot.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {bot.totalProfit >= 0 ? '+' : ''}${bot.totalProfit.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="p-3 border-t border-neutral-700 bg-neutral-800 shrink-0">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xs text-gray-500">24h Volume</div>
                <div className="text-white font-medium text-sm">{selectedSymbol.volume}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">24h High</div>
                <div className="text-green-400 font-medium text-sm">${formatPrice(selectedSymbol.price * 1.02)}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">24h Low</div>
                <div className="text-red-400 font-medium text-sm">${formatPrice(selectedSymbol.price * 0.98)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="h-8 bg-neutral-800 border-t border-neutral-700 flex items-center justify-between px-4 text-xs text-gray-500 shrink-0">
        <div className="flex items-center gap-4">
          <span>Connected</span>
          <span>•</span>
          <span>Latency: 12ms</span>
          <span>•</span>
          <span>v1.0.0</span>
        </div>
        <div className="flex items-center gap-4">
          <span>© 2026 TradeFlow Pro</span>
          <button className="hover:text-white">Terms</button>
          <button className="hover:text-white">Privacy</button>
          <button className="hover:text-white">Support</button>
        </div>
      </footer>
    </div>
  );
}