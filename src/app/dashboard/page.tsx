'use client';

import { useState, useEffect, useCallback } from 'react';
import ReactECharts from 'echarts-for-react';
import Link from 'next/link';
import { 
  TrendingUp, TrendingDown, Wallet, Bot, Activity, 
  PieChart, Target, RefreshCw, Bell, Cpu, LineChart, Copy,
  Settings, Globe, Loader2, Plus, Key
} from 'lucide-react';

interface PriceData {
  symbol: string;
  price: string;
  priceChangePercent: string;
}

interface BotData {
  id: string;
  name: string;
  type: string;
  status: string;
  symbol: string;
  stats: { totalProfit: number; winRate: number; totalTrades: number };
}

interface ApiConfig {
  exchange: string;
  apiKey: string;
  apiSecret: string;
  mode: string;
}

const NAV_ITEMS = [
  { href: '/dashboard', icon: Activity, label: 'Dashboard', active: true },
  { href: '/dashboard/trading', icon: LineChart, label: 'Trading' },
  { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function DashboardPage() {
  const [apiConfig, setApiConfig] = useState<ApiConfig | null>(null);
  const [prices, setPrices] = useState<PriceData[]>([]);
  const [bots, setBots] = useState<BotData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('tradeflow_api_config');
    if (saved) {
      try {
        setApiConfig(JSON.parse(saved));
      } catch {}
    }
    setLoading(false);
  }, []);

  const fetchData = useCallback(async () => {
    if (!apiConfig) return;
    try {
      const [pRes, bRes] = await Promise.all([
        fetch('/api/binance?endpoint=ticker/24hr&testnet=' + (apiConfig.mode === 'demo')),
        fetch('/api/bots?action=list')
      ]);
      if (pRes.ok) {
        const all = await pRes.json();
        if (Array.isArray(all)) {
          const tracked = ['BTCUSDT','ETHUSDT','SOLUSDT','BNBUSDT','XRPUSDT'];
          setPrices(all.filter((t: any) => tracked.includes(t.symbol)));
        }
      }
      if (bRes.ok) {
        const bd = await bRes.json();
        if (Array.isArray(bd)) setBots(bd);
      }
      setLastUpdate(new Date());
    } catch {}
  }, [apiConfig]);

  useEffect(() => {
    if (apiConfig) {
      fetchData();
      const i = setInterval(fetchData, 10000);
      return () => clearInterval(i);
    }
  }, [apiConfig, fetchData]);

  const fmt = (p: string) => {
    const n = parseFloat(p);
    return n >= 1000 ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : n.toFixed(n >= 1 ? 4 : 8);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 flex">
      <aside className="w-56 bg-neutral-900 border-r border-neutral-800 flex flex-col shrink-0">
        <div className="p-4 border-b border-neutral-800">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={16}/>
            </div>
            <span className="text-white font-bold">TradeFlow<span className="text-xs bg-purple-600 px-1 rounded ml-1">MAX</span></span>
          </Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map(item => (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${item.active ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'text-gray-400 hover:bg-neutral-800 hover:text-white'}`}>
              <item.icon size={18}/><span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between px-6 shrink-0">
          <h1 className="text-lg font-bold text-white">Dashboard</h1>
          <div className="flex items-center gap-3">
            {apiConfig && lastUpdate && (
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-green-500"/>
                <span className="text-gray-400">{lastUpdate.toLocaleTimeString()}</span>
                <button onClick={fetchData} className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-800 rounded">
                  <RefreshCw size={16}/>
                </button>
              </div>
            )}
            <span className={`px-2 py-1 rounded text-xs ${apiConfig?.mode === 'demo' ? 'bg-orange-600/20 text-orange-400' : apiConfig ? 'bg-green-600/20 text-green-400' : 'bg-gray-600/20 text-gray-400'}`}>
              {apiConfig?.mode === 'demo' ? 'Demo' : apiConfig?.mode === 'real' ? 'Real' : 'Not Connected'}
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {!apiConfig ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 bg-neutral-800 rounded-2xl flex items-center justify-center mb-6">
                <Key size={40} className="text-gray-500"/>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Connect Your Exchange</h2>
              <p className="text-gray-400 mb-8 max-w-md">
                Add your Binance API key to start trading. Your data will appear here once connected.
              </p>
              <Link href="/dashboard/settings" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-colors">
                <Plus size={18}/>Add API Key
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {prices.length > 0 && (
                <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
                  <div className="flex items-center justify-between p-3 border-b border-neutral-800">
                    <div className="flex items-center gap-2">
                      <Globe size={16} className="text-green-400"/>
                      <span className="text-white font-medium text-sm">Live Prices</span>
                    </div>
                    <span className="text-xs text-gray-500">Auto-refresh: 10s</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {prices.map(t => {
                      const chg = parseFloat(t.priceChangePercent);
                      const pos = chg >= 0;
                      return (
                        <div key={t.symbol} className="p-3 border-r border-b border-neutral-800 hover:bg-neutral-800/50">
                          <div className="text-gray-500 text-xs mb-1">{t.symbol.replace('USDT','')}/USDT</div>
                          <div className="text-white font-bold">${fmt(t.price)}</div>
                          <div className={`text-xs ${pos ? 'text-green-400' : 'text-red-400'}`}>
                            {pos ? '+' : ''}{chg.toFixed(2)}%
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Balance', value: '$0.00', icon: Wallet, color: 'blue' },
                  { label: 'Active Bots', value: `${bots.filter(b => b.status === 'RUNNING').length}`, icon: Bot, color: 'purple' },
                  { label: 'Total Trades', value: bots.reduce((s, b) => s + b.stats.totalTrades, 0).toString(), icon: Activity, color: 'green' },
                  { label: 'Profit', value: `$${bots.reduce((s, b) => s + b.stats.totalProfit, 0).toFixed(2)}`, icon: Target, color: 'orange' },
                ].map((st, i) => {
                  const Icon = st.icon;
                  const cl: Record<string, string> = { blue: 'bg-blue-500/20 text-blue-400', purple: 'bg-purple-500/20 text-purple-400', green: 'bg-green-500/20 text-green-400', orange: 'bg-orange-500/20 text-orange-400' };
                  return (
                    <div key={i} className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
                      <div className={`p-2 rounded-lg w-fit mb-3 ${cl[st.color]}`}><Icon size={18}/></div>
                      <div className="text-gray-500 text-sm">{st.label}</div>
                      <div className="text-2xl font-bold text-white">{st.value}</div>
                    </div>
                  );
                })}
              </div>

              {bots.length > 0 && (
                <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
                  <div className="flex items-center justify-between p-4 border-b border-neutral-800">
                    <h3 className="text-white font-semibold">Your Bots</h3>
                    <Link href="/dashboard/bots" className="text-blue-400 text-sm hover:underline">Manage</Link>
                  </div>
                  <div className="divide-y divide-neutral-800">
                    {bots.map(bot => (
                      <div key={bot.id} className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${bot.status === 'RUNNING' ? 'bg-green-600/20' : 'bg-gray-600/20'}`}>
                            <Bot size={16} className={bot.status === 'RUNNING' ? 'text-green-400' : 'text-gray-400'}/>
                          </div>
                          <div>
                            <div className="text-white font-medium text-sm">{bot.name}</div>
                            <div className="text-gray-500 text-xs">{bot.symbol} • {bot.type}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-sm font-medium ${bot.stats.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {bot.stats.totalProfit >= 0 ? '+' : ''}${bot.stats.totalProfit.toFixed(2)}
                          </div>
                          <div className="text-xs text-gray-500">{bot.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {bots.length === 0 && (
                <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-8 text-center">
                  <Bot size={40} className="text-gray-600 mx-auto mb-3"/>
                  <p className="text-gray-400 mb-4">No bots created yet</p>
                  <Link href="/dashboard/bots" className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-medium">
                    Create Bot
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}