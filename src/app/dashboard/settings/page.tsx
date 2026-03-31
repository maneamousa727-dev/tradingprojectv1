'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Activity, TrendingUp, Bot, Key, Bell, Shield, Palette, Save, 
  Plus, Trash2, Eye, EyeOff, Check, X, Loader2
} from 'lucide-react';

interface ApiConfig {
  id: string;
  exchange: string;
  name: string;
  apiKey: string;
  apiSecret: string;
  mode: 'demo' | 'real';
  isConnected: boolean;
}

const EXCHANGES = [
  { id: 'binance', name: 'Binance', testnetUrl: 'https://testnet.binance.vision' },
  { id: 'bybit', name: 'Bybit' },
  { id: 'okx', name: 'OKX' },
  { id: 'kucoin', name: 'KuCoin' },
  { id: 'gate', name: 'Gate.io' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('api');
  const [apiConfigs, setApiConfigs] = useState<ApiConfig[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [testing, setTesting] = useState<string | null>(null);
  const [newApi, setNewApi] = useState({
    exchange: 'binance',
    name: '',
    apiKey: '',
    apiSecret: '',
    mode: 'demo' as 'demo' | 'real'
  });

  useEffect(() => {
    const saved = localStorage.getItem('tradeflow_api_configs');
    if (saved) {
      try { setApiConfigs(JSON.parse(saved)); } catch {}
    }
  }, []);

  const saveConfigs = (configs: ApiConfig[]) => {
    setApiConfigs(configs);
    localStorage.setItem('tradeflow_api_configs', JSON.stringify(configs));
    if (configs.length > 0) {
      localStorage.setItem('tradeflow_api_config', JSON.stringify(configs[0]));
    } else {
      localStorage.removeItem('tradeflow_api_config');
    }
  };

  const addApi = () => {
    if (!newApi.name || !newApi.apiKey || !newApi.apiSecret) return;
    const config: ApiConfig = {
      id: `api-${Date.now()}`,
      ...newApi,
      isConnected: false
    };
    saveConfigs([...apiConfigs, config]);
    setNewApi({ exchange: 'binance', name: '', apiKey: '', apiSecret: '', mode: 'demo' });
    setShowAddForm(false);
  };

  const removeApi = (id: string) => {
    saveConfigs(apiConfigs.filter(c => c.id !== id));
  };

  const testConnection = async (config: ApiConfig) => {
    setTesting(config.id);
    try {
      const testnet = config.mode === 'demo';
      const res = await fetch(`/api/binance?endpoint=ping&testnet=${testnet}`);
      if (res.ok) {
        const updated = apiConfigs.map(c => 
          c.id === config.id ? { ...c, isConnected: true } : c
        );
        saveConfigs(updated);
      }
    } catch {}
    setTesting(null);
  };

  const setActiveApi = (config: ApiConfig) => {
    localStorage.setItem('tradeflow_api_config', JSON.stringify(config));
    alert(`Switched to ${config.name} (${config.mode})`);
  };

  const tabs = [
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'account', label: 'Account', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 flex">
      <aside className="w-56 bg-neutral-900 border-r border-neutral-800 flex flex-col shrink-0">
        <div className="p-4 border-b border-neutral-800">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={16}/>
            </div>
            <span className="text-white font-bold">TradeFlow</span>
          </Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {[
            { href: '/dashboard', icon: Activity, label: 'Dashboard' },
            { href: '/dashboard/trading', icon: TrendingUp, label: 'Trading' },
            { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
            { href: '/dashboard/settings', icon: Key, label: 'Settings', active: true },
          ].map(item => (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${item.active ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'text-gray-400 hover:bg-neutral-800 hover:text-white'}`}>
              <item.icon size={18}/><span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-white">Settings</h1>
            <p className="text-xs text-gray-500">Configure your exchange connections</p>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-48 bg-neutral-900 border-r border-neutral-800 p-4 shrink-0">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors mb-1 ${activeTab === tab.id ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'text-gray-400 hover:bg-neutral-800 hover:text-white'}`}>
                <tab.icon size={16}/>{tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'api' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-white font-semibold text-xl">API Keys</h2>
                    <p className="text-gray-500 text-sm mt-1">Connect your exchange accounts to enable trading</p>
                  </div>
                  <button onClick={() => setShowAddForm(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
                    <Plus size={16}/>Add API
                  </button>
                </div>

                {showAddForm && (
                  <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-6">
                    <h3 className="text-white font-medium mb-4">Add Exchange Connection</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="exchange" className="block text-sm text-gray-400 mb-1">Exchange</label>
                          <select id="exchange" name="exchange" value={newApi.exchange} onChange={(e) => setNewApi({...newApi, exchange: e.target.value})} className="w-full bg-neutral-800 text-white rounded-lg px-3 py-2 border border-neutral-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                            {EXCHANGES.map(ex => <option key={ex.id} value={ex.id}>{ex.name}</option>)}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="api-name" className="block text-sm text-gray-400 mb-1">Label</label>
                          <input id="api-name" name="apiName" type="text" value={newApi.name} onChange={(e) => setNewApi({...newApi, name: e.target.value})} placeholder="My Binance" className="w-full bg-neutral-800 text-white rounded-lg px-3 py-2 border border-neutral-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"/>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="api-key" className="block text-sm text-gray-400 mb-1">API Key</label>
                        <input id="api-key" name="apiKey" type="text" value={newApi.apiKey} onChange={(e) => setNewApi({...newApi, apiKey: e.target.value})} placeholder="Enter your API key" className="w-full bg-neutral-800 text-white rounded-lg px-3 py-2 border border-neutral-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"/>
                      </div>
                      <div>
                        <label htmlFor="api-secret" className="block text-sm text-gray-400 mb-1">API Secret</label>
                        <input id="api-secret" name="apiSecret" type="password" value={newApi.apiSecret} onChange={(e) => setNewApi({...newApi, apiSecret: e.target.value})} placeholder="Enter your API secret" className="w-full bg-neutral-800 text-white rounded-lg px-3 py-2 border border-neutral-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"/>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-1">Mode</label>
                        <div className="flex gap-2">
                          <button onClick={() => setNewApi({...newApi, mode: 'demo'})} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${newApi.mode === 'demo' ? 'bg-orange-600 text-white' : 'bg-neutral-800 text-gray-400 border border-neutral-700'}`}>
                            Demo / Testnet
                          </button>
                          <button onClick={() => setNewApi({...newApi, mode: 'real'})} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${newApi.mode === 'real' ? 'bg-green-600 text-white' : 'bg-neutral-800 text-gray-400 border border-neutral-700'}`}>
                            Real / Live
                          </button>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button onClick={addApi} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Save Connection</button>
                        <button onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-gray-300 rounded-lg text-sm border border-neutral-700">Cancel</button>
                      </div>
                    </div>
                  </div>
                )}

                {apiConfigs.length === 0 ? (
                  <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-12 text-center">
                    <Key size={48} className="text-gray-600 mx-auto mb-4"/>
                    <h3 className="text-white font-medium mb-2">No API Keys</h3>
                    <p className="text-gray-500 text-sm mb-6">Add your exchange API key to start trading with real data</p>
                    <button onClick={() => setShowAddForm(true)} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
                      Add API Key
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {apiConfigs.map(config => (
                      <div key={config.id} className="bg-neutral-900 rounded-xl border border-neutral-800 p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.mode === 'demo' ? 'bg-orange-600/20' : 'bg-green-600/20'}`}>
                              <Key size={18} className={config.mode === 'demo' ? 'text-orange-400' : 'text-green-400'}/>
                            </div>
                            <div>
                              <div className="text-white font-medium">{config.name}</div>
                              <div className="text-gray-500 text-xs">
                                {EXCHANGES.find(e => e.id === config.exchange)?.name} • {config.mode === 'demo' ? 'Demo' : 'Real'}
                                {config.isConnected && <span className="text-green-400 ml-2">• Connected</span>}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => testConnection(config)} disabled={testing === config.id} className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-gray-300 rounded text-xs border border-neutral-700">
                              {testing === config.id ? <Loader2 className="animate-spin" size={14}/> : 'Test'}
                            </button>
                            <button onClick={() => setActiveApi(config)} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs">
                              Use
                            </button>
                            <button onClick={() => removeApi(config.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-600/20 rounded">
                              <Trash2 size={14}/>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500 text-xs">API Key</span>
                            <div className="text-white font-mono text-xs mt-1 flex items-center gap-2">
                              {showSecrets[config.id] ? config.apiKey : `${config.apiKey.slice(0,8)}...${config.apiKey.slice(-4)}`}
                              <button onClick={() => setShowSecrets(p => ({...p, [config.id]: !p[config.id]}))} className="text-gray-500 hover:text-white">
                                {showSecrets[config.id] ? <EyeOff size={12}/> : <Eye size={12}/>}
                              </button>
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500 text-xs">API Secret</span>
                            <div className="text-white font-mono text-xs mt-1">
                              {showSecrets[config.id] ? config.apiSecret : '••••••••••••••••'}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="bg-yellow-600/10 border border-yellow-600/30 rounded-lg p-4">
                  <p className="text-yellow-400 text-sm">
                    ⚠️ For security, only enable "Spot Trading" permission on your API keys. Never enable withdrawal permissions.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Account</h2>
                <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-6 space-y-4">
                  <div>
                    <label htmlFor="user-name" className="block text-sm text-gray-400 mb-1">Name</label>
                    <input id="user-name" name="userName" type="text" defaultValue="Trader" className="w-full bg-neutral-800 text-white rounded-lg px-3 py-2 border border-neutral-700 focus:border-blue-500"/>
                  </div>
                  <div>
                    <label htmlFor="user-email" className="block text-sm text-gray-400 mb-1">Email</label>
                    <input id="user-email" name="userEmail" type="email" defaultValue="user@example.com" className="w-full bg-neutral-800 text-white rounded-lg px-3 py-2 border border-neutral-700 focus:border-blue-500"/>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Notifications</h2>
                <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-6 space-y-4">
                  {['Trade alerts', 'Bot notifications', 'Price alerts', 'AI insights'].map((label, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-neutral-800 rounded-lg">
                      <span className="text-white">{label}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer"/>
                        <div className="w-11 h-6 bg-neutral-700 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"/>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Appearance</h2>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-6 rounded-xl border-2 border-blue-500 bg-blue-500/10">
                    <div className="w-full h-16 rounded-lg bg-neutral-900 mb-3"/>
                    <span className="text-white font-medium">Dark</span>
                  </button>
                  <button className="p-6 rounded-xl border-2 border-neutral-800 hover:border-neutral-700">
                    <div className="w-full h-16 rounded-lg bg-gray-200 mb-3"/>
                    <span className="text-white font-medium">Light</span>
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-neutral-800">
              <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
                <Save size={18}/>Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}