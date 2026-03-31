'use client';

import { useState, useEffect, useCallback } from 'react';
import ReactECharts from 'echarts-for-react';
import Link from 'next/link';
import { 
  TrendingUp, Cpu, Copy, PieChart, Activity, Bot as BotIcon, BarChart3,
  Play, Pause, Square, Trash2, Settings, Plus, Search, RefreshCw, Loader2,
  Zap, Shield, Target, ChevronDown, Loader
} from 'lucide-react';

interface BotData {
  id: string; name: string; type: string; status: string; symbol: string;
  exchange: string; mode: string;
  stats: { totalTrades: number; winningTrades: number; totalProfit: number; winRate: number };
  deals: any[];
}

const TYPE_CONFIG: Record<string, { color: string; label: string }> = {
  DCA: { color: '#3B82F6', label: 'DCA Bot' },
  GRID: { color: '#8B5CF6', label: 'Grid Bot' },
  SIGNAL: { color: '#F59E0B', label: 'Signal Bot' },
  AI: { color: '#22C55E', label: 'AI Bot' },
  ARBITRAGE: { color: '#EC4899', label: 'Arbitrage Bot' },
};

export default function BotsPage() {
  const [bots, setBots] = useState<BotData[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [newBot, setNewBot] = useState({ name: '', type: 'DCA', symbol: 'BTCUSDT' });

  const fetchBots = useCallback(async () => {
    try {
      const res = await fetch('/api/bots?action=list');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setBots(data);
      }
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchBots(); const i = setInterval(fetchBots, 5000); return () => clearInterval(i); }, [fetchBots]);

  const handleAction = async (action: string, botId: string) => {
    setActionLoading(botId);
    try {
      await fetch('/api/bots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, botId })
      });
      await fetchBots();
    } catch (e) { console.error(e); }
    finally { setActionLoading(null); }
  };

  const handleCreate = async () => {
    if (!newBot.name) return;
    try {
      await fetch('/api/bots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', ...newBot })
      });
      setShowCreate(false);
      setNewBot({ name: '', type: 'DCA', symbol: 'BTCUSDT' });
      await fetchBots();
    } catch (e) { console.error(e); }
  };

  const filtered = bots.filter(b => {
    if (filter !== 'ALL' && b.status !== filter) return false;
    if (search && !b.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
          <BotIcon className="text-white" size={18}/>
        </div>
        <nav className="space-y-2 w-full px-2">
          {[{href:'/dashboard',icon:Activity},{href:'/dashboard/trading',icon:TrendingUp},{href:'/dashboard/agents',icon:Cpu},{href:'/dashboard/bots',icon:BotIcon,active:true},{href:'/dashboard/copy',icon:Copy},{href:'/dashboard/portfolio',icon:PieChart}].map((item:any)=>(
            <Link key={item.href} href={item.href} className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${item.active?'bg-purple-600 text-white':'text-gray-400 hover:bg-neutral-700 hover:text-white'}`} title={item.label||''}>
              <item.icon size={18}/>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div><h1 className="text-lg font-bold text-white">Trading Bots</h1><p className="text-xs text-gray-500">Automated trading strategies</p></div>
          <div className="flex items-center gap-3">
            <button onClick={fetchBots} className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg"><RefreshCw size={18} className={loading?'animate-spin':''}/></button>
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium text-sm hover:opacity-90">
              <Plus size={16}/>Create Bot
            </button>
          </div>
        </header>

        {/* Filters */}
        <div className="bg-neutral-800 px-6 py-3 border-b border-neutral-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"/>
              <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-neutral-700 text-white rounded-lg pl-9 pr-3 py-2 text-sm border-none w-64 focus:ring-1 focus:ring-purple-500"/>
            </div>
            <div className="flex items-center gap-1 bg-neutral-700 rounded-lg p-1">
              {['ALL','RUNNING','PAUSED','STOPPED'].map(s => (
                <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1 text-xs rounded transition-colors ${filter===s?'bg-purple-600 text-white':'text-gray-400 hover:text-white'}`}>{s}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Create Bot Modal */}
        {showCreate && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6 w-96">
              <h3 className="text-white font-semibold mb-4">Create New Bot</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-400 mb-1" htmlFor="bot-name">Name</label>
                  <input id="bot-name" name="botName" type="text" value={newBot.name} onChange={(e) => setNewBot({...newBot, name: e.target.value})} placeholder="My DCA Bot" className="w-full bg-neutral-700 text-white rounded px-3 py-2 border-none focus:ring-2 focus:ring-purple-500"/>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1" htmlFor="bot-type">Type</label>
                  <select id="bot-type" name="botType" value={newBot.type} onChange={(e) => setNewBot({...newBot, type: e.target.value})} className="w-full bg-neutral-700 text-white rounded px-3 py-2 border-none">
                    <option value="DCA">DCA</option>
                    <option value="GRID">Grid</option>
                    <option value="SIGNAL">Signal</option>
                    <option value="AI">AI</option>
                    <option value="ARBITRAGE">Arbitrage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1" htmlFor="bot-symbol">Symbol</label>
                  <select id="bot-symbol" name="botSymbol" value={newBot.symbol} onChange={(e) => setNewBot({...newBot, symbol: e.target.value})} className="w-full bg-neutral-700 text-white rounded px-3 py-2 border-none">
                    <option>BTCUSDT</option><option>ETHUSDT</option><option>SOLUSDT</option><option>BNBUSDT</option>
                  </select>
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={handleCreate} className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded font-medium">Create</button>
                  <button onClick={() => setShowCreate(false)} className="flex-1 py-2 bg-neutral-700 hover:bg-neutral-600 text-gray-300 rounded">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bots Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center h-full"><Loader2 className="animate-spin text-purple-500" size={32}/></div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <BotIcon size={64} className="text-gray-600 mb-4"/>
              <h3 className="text-white text-xl font-medium mb-2">No Bots Found</h3>
              <p className="text-gray-500 mb-6">Create your first bot to start automated trading</p>
              <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium">
                <Plus size={18}/>Create Bot
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(bot => {
                const config = TYPE_CONFIG[bot.type] || { color: '#6B7280', label: bot.type };
                const profitChart = Array.from({ length: 20 }, (_, i) => 100 + Math.random() * 10 + (i * 0.5));
                return (
                  <div key={bot.id} className="bg-neutral-800 rounded-xl border border-neutral-700 hover:border-neutral-600 transition-all overflow-hidden">
                    <div className="p-4 border-b border-neutral-700/50" style={{ borderLeft: `4px solid ${config.color}` }}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white font-semibold">{bot.name}</div>
                          <div className="text-gray-500 text-xs">{bot.symbol} • {config.label}</div>
                        </div>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${bot.status === 'RUNNING' ? 'bg-green-500/30 text-green-100' : bot.status === 'PAUSED' ? 'bg-yellow-500/30 text-yellow-100' : 'bg-gray-500/30 text-gray-100'}`}>{bot.status}</span>
                      </div>
                    </div>
                    <div className="h-16 opacity-50">
                      <ReactECharts option={{ grid: { left: 0, right: 0, top: 0, bottom: 0 }, xAxis: { type: 'category', show: false, data: profitChart.map((_, i) => i) }, yAxis: { type: 'value', show: false }, series: [{ type: 'line', data: profitChart, smooth: true, showSymbol: false, lineStyle: { color: config.color, width: 2 } }], tooltip: { show: false } }} style={{ height: '100%', width: '100%' }} opts={{ renderer: 'canvas' }}/>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-neutral-700/50 rounded p-2">
                          <div className="text-gray-500 text-xs">Profit</div>
                          <div className={`font-bold ${bot.stats.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>{bot.stats.totalProfit >= 0 ? '+' : ''}${bot.stats.totalProfit.toFixed(2)}</div>
                        </div>
                        <div className="bg-neutral-700/50 rounded p-2">
                          <div className="text-gray-500 text-xs">Win Rate</div>
                          <div className="text-white font-bold">{bot.stats.winRate.toFixed(1)}%</div>
                        </div>
                        <div className="bg-neutral-700/50 rounded p-2">
                          <div className="text-gray-500 text-xs">Trades</div>
                          <div className="text-white font-bold">{bot.stats.totalTrades}</div>
                        </div>
                        <div className="bg-neutral-700/50 rounded p-2">
                          <div className="text-gray-500 text-xs">Mode</div>
                          <div className="text-white font-bold text-xs">{bot.mode}</div>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-2 border-t border-neutral-700">
                        {actionLoading === bot.id ? (
                          <button className="flex-1 py-2 bg-neutral-700 rounded text-sm"><Loader2 className="animate-spin mx-auto" size={16}/></button>
                        ) : bot.status === 'RUNNING' ? (
                          <button onClick={() => handleAction('pause', bot.id)} className="flex-1 flex items-center justify-center gap-1 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm transition-colors"><Pause size={14}/>Pause</button>
                        ) : (
                          <button onClick={() => handleAction('start', bot.id)} className="flex-1 flex items-center justify-center gap-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"><Play size={14}/>Start</button>
                        )}
                        <button onClick={() => handleAction('stop', bot.id)} className="p-2 bg-neutral-700 hover:bg-neutral-600 text-gray-400 hover:text-white rounded transition-colors"><Square size={14}/></button>
                        <button onClick={() => handleAction('delete', bot.id)} className="p-2 bg-neutral-700 hover:bg-red-600/20 text-gray-400 hover:text-red-400 rounded transition-colors"><Trash2 size={14}/></button>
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