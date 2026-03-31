'use client';

import { useState } from 'react';
import { useTradingStore } from '@/stores/tradingStore';
import Link from 'next/link';
import { 
  TrendingUp, Cpu, Copy, PieChart, Settings as SettingsIcon, Activity, Bot,
  User, Key, Bell, Shield, Globe, Palette, Save, Wallet, Check, Eye, EyeOff, Plus, Trash2
} from 'lucide-react';

interface ApiConfig {
  id: string;
  exchange: string;
  name: string;
  apiKey: string;
  apiSecret: string;
  mode: 'demo' | 'real';
  status: 'connected' | 'disconnected';
}

const EXCHANGES = [
  { id: 'binance', name: 'Binance', hasTestnet: true },
  { id: 'bybit', name: 'Bybit', hasTestnet: true },
  { id: 'okx', name: 'OKX', hasTestnet: true },
  { id: 'kucoin', name: 'KuCoin', hasTestnet: true },
  { id: 'gate', name: 'Gate.io', hasTestnet: true },
  { id: 'custom', name: 'Custom Exchange', hasTestnet: false },
];

export default function SettingsPage() {
  const { mode, setMode } = useTradingStore();
  const [activeTab, setActiveTab] = useState('account');
  const [apiConfigs, setApiConfigs] = useState<ApiConfig[]>([]);
  const [showAddApi, setShowAddApi] = useState(false);
  const [showSecret, setShowSecret] = useState<Record<string, boolean>>({});
  const [newApi, setNewApi] = useState({ exchange: 'binance', name: '', apiKey: '', apiSecret: '', mode: 'demo' as 'demo' | 'real' });

  const toggleSecret = (id: string) => setShowSecret(prev => ({ ...prev, [id]: !prev[id] }));

  const addApi = () => {
    if (!newApi.name || !newApi.apiKey || !newApi.apiSecret) return;
    setApiConfigs([...apiConfigs, { ...newApi, id: `api-${Date.now()}`, status: 'disconnected' }]);
    setNewApi({ exchange: 'binance', name: '', apiKey: '', apiSecret: '', mode: 'demo' });
    setShowAddApi(false);
  };

  const removeApi = (id: string) => setApiConfigs(apiConfigs.filter(a => a.id !== id));

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-lg flex items-center justify-center mb-6">
          <SettingsIcon className="text-white" size={18}/>
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            {href:'/dashboard',icon:Activity},{href:'/dashboard/trading',icon:TrendingUp},{href:'/dashboard/agents',icon:Cpu},
            {href:'/dashboard/bots',icon:Bot},{href:'/dashboard/copy',icon:Copy},{href:'/dashboard/portfolio',icon:PieChart},
            {href:'/dashboard/settings',icon:SettingsIcon,active:true}
          ].map((item:any)=>(
            <Link key={item.href} href={item.href} className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${item.active?'bg-gray-600 text-white':'text-gray-400 hover:bg-neutral-700 hover:text-white'}`} title={item.label||''}>
              <item.icon size={18}/>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div><h1 className="text-lg font-bold text-white">Settings</h1><p className="text-xs text-gray-500">Manage your account and preferences</p></div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-56 bg-neutral-800 border-r border-neutral-700 p-4 shrink-0">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors mb-1 ${activeTab === tab.id ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'text-gray-400 hover:bg-neutral-700 hover:text-white'}`}>
                <tab.icon size={16}/>{tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Account Settings</h2>
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6">
                  <h3 className="text-white font-medium mb-4">Profile Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="display-name" className="block text-sm text-gray-400 mb-1">Display Name</label>
                      <input id="display-name" name="displayName" type="text" defaultValue="Trader" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-blue-500"/>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm text-gray-400 mb-1">Email</label>
                      <input id="email" name="email" type="email" defaultValue="trader@example.com" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-blue-500"/>
                    </div>
                    <div>
                      <label htmlFor="timezone" className="block text-sm text-gray-400 mb-1">Timezone</label>
                      <select id="timezone" name="timezone" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none">
                        <option>UTC+3 (Riyadh)</option><option>UTC+2 (Cairo)</option><option>UTC+0 (London)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Default Trading Mode</label>
                      <div className="flex gap-2">
                        <button onClick={() => setMode('DEMO')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'DEMO' ? 'bg-orange-600 text-white' : 'bg-neutral-700 text-gray-400'}`}>Demo</button>
                        <button onClick={() => setMode('REAL')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'REAL' ? 'bg-green-600 text-white' : 'bg-neutral-700 text-gray-400'}`}>Real</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-white font-semibold text-xl">API Keys</h2>
                  <button onClick={() => setShowAddApi(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                    <Plus size={16}/>Add API Key
                  </button>
                </div>

                {showAddApi && (
                  <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6">
                    <h3 className="text-white font-medium mb-4">Add New API Connection</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="exchange-select" className="block text-sm text-gray-400 mb-1">Exchange</label>
                          <select id="exchange-select" name="exchange" value={newApi.exchange} onChange={(e) => setNewApi({...newApi, exchange: e.target.value})} className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none">
                            {EXCHANGES.map(ex => <option key={ex.id} value={ex.id}>{ex.name}</option>)}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="api-label" className="block text-sm text-gray-400 mb-1">Label</label>
                          <input id="api-label" name="apiLabel" type="text" value={newApi.name} onChange={(e) => setNewApi({...newApi, name: e.target.value})} placeholder="My Binance Account" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-blue-500"/>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="api-key-input" className="block text-sm text-gray-400 mb-1">API Key</label>
                        <input id="api-key-input" name="apiKey" type="text" value={newApi.apiKey} onChange={(e) => setNewApi({...newApi, apiKey: e.target.value})} placeholder="Your API Key" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-blue-500"/>
                      </div>
                      <div>
                        <label htmlFor="api-secret-input" className="block text-sm text-gray-400 mb-1">API Secret</label>
                        <input id="api-secret-input" name="apiSecret" type="password" value={newApi.apiSecret} onChange={(e) => setNewApi({...newApi, apiSecret: e.target.value})} placeholder="Your API Secret" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-blue-500"/>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-1">Mode</label>
                        <div className="flex gap-2">
                          <button onClick={() => setNewApi({...newApi, mode: 'demo'})} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${newApi.mode === 'demo' ? 'bg-orange-600 text-white' : 'bg-neutral-700 text-gray-400'}`}>Demo / Testnet</button>
                          <button onClick={() => setNewApi({...newApi, mode: 'real'})} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${newApi.mode === 'real' ? 'bg-green-600 text-white' : 'bg-neutral-700 text-gray-400'}`}>Real / Live</button>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button onClick={addApi} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Add Connection</button>
                        <button onClick={() => setShowAddApi(false)} className="px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-gray-300 rounded-lg text-sm">Cancel</button>
                      </div>
                    </div>
                  </div>
                )}

                {apiConfigs.length === 0 ? (
                  <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-8 text-center">
                    <Key size={48} className="text-gray-500 mx-auto mb-3"/>
                    <p className="text-gray-400 mb-2">No API keys configured</p>
                    <p className="text-gray-500 text-sm mb-4">Connect your exchange accounts to enable trading</p>
                    <button onClick={() => setShowAddApi(true)} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">Add API Key</button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {apiConfigs.map(api => (
                      <div key={api.id} className="bg-neutral-800 rounded-xl border border-neutral-700 p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${api.mode === 'demo' ? 'bg-orange-600/20' : 'bg-green-600/20'}`}>
                              <Key size={18} className={api.mode === 'demo' ? 'text-orange-400' : 'text-green-400'}/>
                            </div>
                            <div>
                              <div className="text-white font-medium">{api.name}</div>
                              <div className="text-gray-500 text-xs">{EXCHANGES.find(e => e.id === api.exchange)?.name || api.exchange} • {api.mode === 'demo' ? 'Demo' : 'Real'}</div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => toggleSecret(api.id)} className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
                              {showSecret[api.id] ? <EyeOff size={16}/> : <Eye size={16}/>}
                            </button>
                            <button onClick={() => removeApi(api.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-600/20 rounded">
                              <Trash2 size={16}/>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">API Key:</span>
                            <div className="text-white font-mono text-xs mt-1">
                              {showSecret[api.id] ? api.apiKey : `${api.apiKey.slice(0, 8)}...${api.apiKey.slice(-4)}`}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500">API Secret:</span>
                            <div className="text-white font-mono text-xs mt-1">
                              {showSecret[api.id] ? api.apiSecret : '••••••••••••••••'}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="bg-yellow-600/20 border border-yellow-600 rounded-lg p-4">
                  <p className="text-yellow-400 text-sm">
                    ⚠️ Your API keys are stored securely. Never share them with anyone. For real trading, only enable trading permissions (not withdrawal).
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Notifications</h2>
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6 space-y-4">
                  {[
                    { label: 'Trade Notifications', desc: 'Get notified for every trade execution', id: 'trade-notif' },
                    { label: 'Bot Alerts', desc: 'Notifications for bot activities', id: 'bot-notif' },
                    { label: 'Agent Insights', desc: 'AI agent analysis notifications', id: 'agent-notif' },
                    { label: 'Price Alerts', desc: 'Price movement notifications', id: 'price-notif' },
                  ].map(item => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-neutral-700 rounded-lg">
                      <div>
                        <label htmlFor={item.id} className="text-white block cursor-pointer">{item.label}</label>
                        <span className="text-gray-400 text-sm">{item.desc}</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input id={item.id} name={item.id} type="checkbox" defaultChecked className="sr-only peer"/>
                        <div className="w-11 h-6 bg-neutral-600 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Security</h2>
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-neutral-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Shield size={20} className="text-green-400"/>
                      <div><span className="text-white block">Two-Factor Authentication</span><span className="text-gray-400 text-sm">Add extra security</span></div>
                    </div>
                    <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm">Enable</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-neutral-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Shield size={20} className="text-blue-400"/>
                      <div><span className="text-white block">Change Password</span><span className="text-gray-400 text-sm">Update password</span></div>
                    </div>
                    <button className="px-4 py-2 bg-neutral-600 hover:bg-neutral-500 text-white rounded-lg text-sm">Change</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Appearance</h2>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-6 rounded-xl border-2 border-blue-500 bg-blue-500/10">
                    <div className="w-full h-20 rounded-lg bg-neutral-900 mb-4"/>
                    <span className="text-white font-medium">Dark Theme</span>
                  </button>
                  <button className="p-6 rounded-xl border-2 border-neutral-700 hover:border-neutral-600">
                    <div className="w-full h-20 rounded-lg bg-gray-200 mb-4"/>
                    <span className="text-white font-medium">Light Theme</span>
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-neutral-700">
              <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
                <Save size={18}/>Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}