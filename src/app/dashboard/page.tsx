'use client';

import { useState, useEffect, useCallback } from 'react';
import ReactECharts from 'echarts-for-react';
import Link from 'next/link';
import { 
  TrendingUp, TrendingDown, Wallet, Bot, Activity, 
  PieChart, Target, RefreshCw, Bell, Cpu, LineChart, Copy,
  Settings, Globe, Loader2
} from 'lucide-react';

interface PriceData {
  symbol: string;
  price: string;
  priceChangePercent: string;
  volume: string;
}

interface BotData {
  id: string;
  name: string;
  type: string;
  status: string;
  symbol: string;
  stats: { totalProfit: number; winRate: number; totalTrades: number };
}

const NAV_ITEMS = [
  { href: '/dashboard', icon: Activity, label: 'Dashboard', active: true },
  { href: '/dashboard/trading', icon: LineChart, label: 'Trading' },
  { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents' },
  { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
  { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade' },
  { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio' },
];

const TRACKED = ['BTCUSDT','ETHUSDT','SOLUSDT','BNBUSDT','XRPUSDT','ADAUSDT'];

export default function DashboardPage() {
  const [prices, setPrices] = useState<PriceData[]>([]);
  const [bots, setBots] = useState<BotData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [error, setError] = useState<string|null>(null);

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const [pRes, bRes] = await Promise.all([
        fetch('/api/binance?endpoint=ticker/24hr'),
        fetch('/api/bots?action=list')
      ]);
      if (pRes.ok) {
        const all = await pRes.json();
        if (Array.isArray(all)) setPrices(all.filter((t:any)=>TRACKED.includes(t.symbol)));
      }
      if (bRes.ok) {
        const bd = await bRes.json();
        if (Array.isArray(bd)) setBots(bd);
      }
      setLastUpdate(new Date());
    } catch(e:any) { setError(e.message); }
    finally { setLoading(false); }
  },[]);

  useEffect(()=>{fetchData();const i=setInterval(fetchData,10000);return()=>clearInterval(i);},[fetchData]);

  const fmt = (p:string)=>{const n=parseFloat(p);return n>=1000?n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):n.toFixed(n>=1?4:8);};
  const activeBots = bots.filter(b=>b.status==='RUNNING');
  const totalProfit = bots.reduce((s,b)=>s+b.stats.totalProfit,0);

  const eqCurve = [10000,10200,10150,10400,10600,10500,10800,11000,11200,11100,11500,11800,12000];
  const eqOpt = {grid:{left:50,right:20,top:20,bottom:30},xAxis:{type:'category'as const,data:eqCurve.map((_,i)=>`D${i+1}`),axisLine:{lineStyle:{color:'#333'}},axisLabel:{color:'#666',fontSize:10}},yAxis:{type:'value'as const,axisLine:{lineStyle:{color:'#333'}},axisLabel:{color:'#666',fontSize:10},splitLine:{lineStyle:{color:'#222'}}},series:[{type:'line'as const,data:eqCurve,smooth:true,showSymbol:false,lineStyle:{color:'#22C55E',width:2},areaStyle:{color:{type:'linear',x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:'#22C55E40'},{offset:1,color:'#22C55E00'}]}}}],tooltip:{trigger:'axis'as const}};

  return (
    <div className="min-h-screen bg-neutral-900 flex">
      <aside className="w-56 bg-neutral-800 border-r border-neutral-700 flex flex-col shrink-0">
        <div className="p-4 border-b border-neutral-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={16}/>
            </div>
            <span className="text-white font-bold">TradeFlow<span className="text-xs bg-purple-600 text-white px-1 rounded ml-1">MAX</span></span>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map(item=>(
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${item.active?'bg-blue-600/20 text-blue-400 border border-blue-600/30':'text-gray-400 hover:bg-neutral-700 hover:text-white'}`}>
              <item.icon size={18}/><span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-neutral-700">
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:bg-neutral-700 hover:text-white text-sm">
            <Settings size={18}/><span>Settings</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <h1 className="text-lg font-bold text-white">Dashboard</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <div className={`w-2 h-2 rounded-full ${error?'bg-red-500':'bg-green-500'}`}/>
              <span className="text-gray-400">Live: {lastUpdate.toLocaleTimeString()}</span>
              <button onClick={fetchData} className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
                <RefreshCw size={16} className={loading?'animate-spin':''}/>
              </button>
            </div>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg relative">
              <Bell size={18}/><span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full"/>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">T</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Live Prices */}
          <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
            <div className="flex items-center justify-between p-3 border-b border-neutral-700">
              <div className="flex items-center gap-2">
                <Globe size={16} className="text-green-400"/>
                <span className="text-white font-medium text-sm">Live Binance Prices</span>
              </div>
              <span className="text-xs text-gray-500">Auto-refresh: 10s</span>
            </div>
            {loading && prices.length===0 ? (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="animate-spin text-blue-500" size={24}/>
                <span className="ml-2 text-gray-400">Loading from Binance...</span>
              </div>
            ) : error ? (
              <div className="p-4 text-red-400 text-sm">Error: {error}</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                {prices.map(t=>{
                  const chg=parseFloat(t.priceChangePercent);
                  const pos=chg>=0;
                  const base=t.symbol.replace('USDT','');
                  return (
                    <div key={t.symbol} className="p-3 border-r border-b border-neutral-700 hover:bg-neutral-700/50 transition-colors">
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-white font-medium text-sm">{base}</span>
                        <span className="text-gray-500 text-xs">/USDT</span>
                      </div>
                      <div className="text-white font-bold">${fmt(t.price)}</div>
                      <div className={`flex items-center gap-1 text-xs ${pos?'text-green-400':'text-red-400'}`}>
                        {pos?<TrendingUp size={12}/>:<TrendingDown size={12}/>}
                        {pos?'+':''}{chg.toFixed(2)}%
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {label:'Balance',value:'$10,000',icon:Wallet,color:'blue',change:'+2.4%'},
              {label:'Active Bots',value:`${activeBots.length}/${bots.length}`,icon:Bot,color:'purple',sub:`$${totalProfit.toFixed(2)} profit`},
              {label:'24h Trades',value:bots.reduce((s,b)=>s+b.stats.totalTrades,0).toString(),icon:Activity,color:'green'},
              {label:'Avg Win Rate',value:`${bots.length>0?(bots.reduce((s,b)=>s+b.stats.winRate,0)/bots.length).toFixed(1):0}%`,icon:Target,color:'orange'},
            ].map((st,i)=>{
              const Icon=st.icon;
              const cl:Record<string,string>={blue:'bg-blue-500/20 text-blue-400',purple:'bg-purple-500/20 text-purple-400',green:'bg-green-500/20 text-green-400',orange:'bg-orange-500/20 text-orange-400'};
              return (
                <div key={i} className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2 rounded-lg ${cl[st.color]}`}><Icon size={18}/></div>
                    {st.change && <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">{st.change}</span>}
                  </div>
                  <div className="text-gray-400 text-sm mb-1">{st.label}</div>
                  <div className="text-2xl font-bold text-white">{st.value}</div>
                  {st.sub && <div className="text-xs text-gray-500 mt-1">{st.sub}</div>}
                </div>
              );
            })}
          </div>

          {/* Charts & Bots */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
              <h3 className="text-white font-semibold mb-4">Portfolio Performance</h3>
              <ReactECharts option={eqOpt} style={{height:250}} opts={{renderer:'canvas'}}/>
            </div>
            <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-neutral-700">
                <h3 className="text-white font-semibold">Active Bots</h3>
                <Link href="/dashboard/bots" className="text-blue-400 text-sm hover:underline">Manage</Link>
              </div>
              <div className="divide-y divide-neutral-700 max-h-[280px] overflow-y-auto">
                {bots.length>0 ? bots.slice(0,5).map(bot=>(
                  <div key={bot.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${bot.status==='RUNNING'?'bg-green-600/20':'bg-gray-600/20'}`}>
                        <Bot size={16} className={bot.status==='RUNNING'?'text-green-400':'text-gray-400'}/>
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">{bot.name}</div>
                        <div className="text-gray-500 text-xs">{bot.symbol} • {bot.type}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${bot.stats.totalProfit>=0?'text-green-400':'text-red-400'}`}>
                        {bot.stats.totalProfit>=0?'+':''}${bot.stats.totalProfit.toFixed(2)}
                      </div>
                      <div className={`text-xs ${bot.status==='RUNNING'?'text-green-400':'text-gray-400'}`}>{bot.status}</div>
                    </div>
                  </div>
                )) : <div className="p-8 text-center text-gray-500">No bots found</div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}