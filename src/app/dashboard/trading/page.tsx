'use client';

import { useState, useEffect, useCallback } from 'react';
import { AdvancedChart } from '@/components/charts/AdvancedChart';
import Link from 'next/link';
import { 
  TrendingUp, LineChart, Bot, PieChart, Activity, 
  Settings, RefreshCw, Wallet, Key, Globe
} from 'lucide-react';

interface ApiConfig {
  exchange: string;
  apiKey: string;
  apiSecret: string;
  mode: string;
}

interface PriceData {
  symbol: string;
  price: string;
  priceChangePercent: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
}

const TRACKED = ['BTCUSDT','ETHUSDT','SOLUSDT','BNBUSDT','XRPUSDT','ADAUSDT','DOGEUSDT','DOTUSDT','LINKUSDT','AVAXUSDT','LTCUSDT','MATICUSDT'];
const TIMEFRAMES = ['1m','5m','15m','1H','4H','1D','1W'];

export default function TradingPage() {
  const [apiConfig, setApiConfig] = useState<ApiConfig | null>(null);
  const [prices, setPrices] = useState<PriceData[]>([]);
  const [currentPair, setCurrentPair] = useState('BTCUSDT');
  const [timeframe, setTimeframe] = useState('1H');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('tradeflow_api_config');
    if (saved) {
      try { setApiConfig(JSON.parse(saved)); } catch {}
    }
    setLoading(false);
  }, []);

  const fetchPrices = useCallback(async () => {
    try {
      const testnet = apiConfig?.mode === 'demo';
      const res = await fetch(`/api/binance?endpoint=ticker/24hr&testnet=${testnet}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setPrices(data.filter((t: any) => TRACKED.includes(t.symbol)));
        }
      }
    } catch {}
  }, [apiConfig]);

  useEffect(() => {
    if (apiConfig) {
      fetchPrices();
      const i = setInterval(fetchPrices, 5000);
      return () => clearInterval(i);
    }
  }, [apiConfig, fetchPrices]);

  const selectedTicker = prices.find(p => p.symbol === currentPair);
  const fmt = (p: string) => { const n = parseFloat(p); return n >= 1000 ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : n.toFixed(n >= 1 ? 4 : 8); };

  if (loading) {
    return <div className="min-h-screen bg-neutral-950 flex items-center justify-center"><div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"/></div>;
  }

  return (
    <div className="h-screen bg-neutral-950 flex overflow-hidden">
      <aside className="w-16 bg-neutral-900 border-r border-neutral-800 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
          <TrendingUp className="text-white" size={18}/>
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            {href:'/dashboard',icon:Activity,label:'Dashboard'},
            {href:'/dashboard/trading',icon:LineChart,label:'Trading',active:true},
            {href:'/dashboard/bots',icon:Bot,label:'Bots'},
            {href:'/dashboard/portfolio',icon:PieChart,label:'Portfolio'},
          ].map(item=>(
            <Link key={item.href} href={item.href} className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${item.active?'bg-blue-600 text-white':'text-gray-400 hover:bg-neutral-800 hover:text-white'}`} title={item.label}>
              <item.icon size={18}/>
            </Link>
          ))}
        </nav>
        <div className="mt-auto w-full px-2">
          <Link href="/dashboard/settings" className="w-full aspect-square flex items-center justify-center rounded-xl text-gray-400 hover:bg-neutral-800 hover:text-white">
            <Settings size={18}/>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-12 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4">
            <select value={currentPair} onChange={(e) => setCurrentPair(e.target.value)} className="bg-neutral-800 text-white text-sm rounded-lg px-3 py-1.5 border border-neutral-700">
              {TRACKED.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {selectedTicker && (
              <>
                <span className="text-white font-bold">${fmt(selectedTicker.price)}</span>
                <span className={`text-sm ${parseFloat(selectedTicker.priceChangePercent) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {parseFloat(selectedTicker.priceChangePercent) >= 0 ? '+' : ''}{parseFloat(selectedTicker.priceChangePercent).toFixed(2)}%
                </span>
              </>
            )}
            <div className="h-6 w-px bg-neutral-700"/>
            <div className="flex gap-1">
              {TIMEFRAMES.map(tf => (
                <button key={tf} onClick={() => setTimeframe(tf)} className={`px-2 py-1 text-xs rounded ${timeframe === tf ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}>{tf}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded text-xs ${apiConfig?.mode === 'demo' ? 'bg-orange-600/20 text-orange-400' : apiConfig ? 'bg-green-600/20 text-green-400' : 'bg-gray-600/20 text-gray-400'}`}>
              {apiConfig?.mode === 'demo' ? 'Demo' : apiConfig ? 'Real' : 'No API'}
            </span>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 min-w-0">
            {!apiConfig ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Key size={48} className="text-gray-600 mb-4"/>
                <h2 className="text-xl font-bold text-white mb-2">Connect Exchange</h2>
                <p className="text-gray-400 mb-6">Add your API key to view live charts</p>
                <Link href="/dashboard/settings" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium">Add API Key</Link>
              </div>
            ) : (
              <AdvancedChart height="100%" symbol={currentPair} timeframe={timeframe}/>
            )}
          </div>

          <div className="w-80 bg-neutral-900 border-l border-neutral-800 flex flex-col shrink-0">
            <div className="p-4 border-b border-neutral-800">
              <div className="flex gap-2 mb-3">
                <button className="flex-1 py-2 rounded font-medium text-sm bg-green-600 text-white">BUY</button>
                <button className="flex-1 py-2 rounded font-medium text-sm bg-neutral-800 text-gray-400 border border-neutral-700">SELL</button>
              </div>
              <div className="space-y-3">
                <select className="w-full bg-neutral-800 text-white text-sm rounded px-2 py-1.5 border border-neutral-700">
                  <option>Limit</option><option>Market</option><option>Stop Limit</option>
                </select>
                <input type="number" id="trade-price" name="price" placeholder="Price" className="w-full bg-neutral-800 text-white text-sm rounded px-3 py-2 border border-neutral-700 focus:border-blue-500"/>
                <input type="number" id="trade-amount" name="amount" placeholder="Amount" className="w-full bg-neutral-800 text-white text-sm rounded px-3 py-2 border border-neutral-700 focus:border-blue-500"/>
                <div className="grid grid-cols-2 gap-2">
                  <input type="number" id="stop-loss" name="stopLoss" placeholder="Stop Loss" className="bg-neutral-800 text-white text-sm rounded px-2 py-1.5 border border-neutral-700 focus:border-red-500"/>
                  <input type="number" id="take-profit" name="takeProfit" placeholder="Take Profit" className="bg-neutral-800 text-white text-sm rounded px-2 py-1.5 border border-neutral-700 focus:border-green-500"/>
                </div>
                <button className="w-full py-2.5 bg-green-600 hover:bg-green-700 rounded font-medium text-sm">Buy {currentPair.replace('USDT','')}</button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <h3 className="text-white font-medium text-sm mb-3">Open Positions</h3>
              <div className="text-center py-8 text-gray-500 text-sm">No open positions</div>
            </div>

            {selectedTicker && (
              <div className="p-3 border-t border-neutral-800">
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div><div className="text-gray-500">24h High</div><div className="text-green-400">${fmt(selectedTicker.highPrice)}</div></div>
                  <div><div className="text-gray-500">24h Low</div><div className="text-red-400">${fmt(selectedTicker.lowPrice)}</div></div>
                  <div><div className="text-gray-500">Volume</div><div className="text-white">{(parseFloat(selectedTicker.volume)/1e6).toFixed(1)}M</div></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}