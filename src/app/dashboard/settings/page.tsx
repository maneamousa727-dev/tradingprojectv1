'use client';

import { useState } from 'react';
import { useTradingStore } from '@/stores/tradingStore';
import Link from 'next/link';
import { 
  TrendingUp, Cpu, Copy, PieChart, Settings, Activity, Bot,
  User, Key, Bell, Shield, Globe, Palette, Save, Moon, Sun,
  Wallet, Lock, Eye, EyeOff, Check
} from 'lucide-react';

export default function SettingsPage() {
  const { mode, setMode } = useTradingStore();
  const [activeTab, setActiveTab] = useState('account');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe },
  ];

  return (
    <div className="h-screen bg-neutral-900 flex overflow-hidden">
      <aside className="w-16 bg-neutral-800 border-r border-neutral-700 flex flex-col items-center py-4 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-lg flex items-center justify-center mb-6">
          <Settings className="text-white" size={18} />
        </div>
        <nav className="space-y-2 w-full px-2">
          {[
            { href: '/dashboard', icon: Activity, label: 'Dashboard' },
            { href: '/dashboard/trading', icon: TrendingUp, label: 'Trading' },
            { href: '/dashboard/agents', icon: Cpu, label: 'AI Agents' },
            { href: '/dashboard/bots', icon: Bot, label: 'Bots' },
            { href: '/dashboard/copy', icon: Copy, label: 'Copy Trade' },
            { href: '/dashboard/portfolio', icon: PieChart, label: 'Portfolio' },
            { href: '/dashboard/settings', icon: Settings, label: 'Settings', active: true },
          ].map((item) => (
            <Link key={item.href} href={item.href}
              className={`w-full aspect-square flex items-center justify-center rounded-xl transition-colors ${
                item.active ? 'bg-gray-600 text-white' : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
              }`}
              title={item.label}
            >
              <item.icon size={18} />
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-white">Settings</h1>
            <p className="text-xs text-gray-500">Manage your account and preferences</p>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Tabs */}
          <div className="w-56 bg-neutral-800 border-r border-neutral-700 p-4 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors mb-1 ${
                  activeTab === tab.id
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30'
                    : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Account Settings</h2>
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6">
                  <h3 className="text-white font-medium mb-4">Profile Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Display Name</label>
                      <input type="text" defaultValue="Trader" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Email</label>
                      <input type="email" defaultValue="trader@example.com" className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Timezone</label>
                      <select className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 border-none">
                        <option>UTC+3 (Riyadh)</option>
                        <option>UTC+2 (Cairo)</option>
                        <option>UTC+0 (London)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Default Mode</label>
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
                <h2 className="text-white font-semibold text-xl">API Keys</h2>
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6">
                  <h3 className="text-white font-medium mb-4">Binance API Connection</h3>
                  <div className="p-8 bg-neutral-700 rounded-lg text-center">
                    <Key size={48} className="text-gray-500 mx-auto mb-3" />
                    <p className="text-gray-400 mb-2">No API keys configured</p>
                    <p className="text-gray-500 text-sm mb-4">Connect your Binance account to enable real trading</p>
                    <button className="px-6 py-2.5 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-medium">Connect Binance</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Notifications</h2>
                <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6 space-y-4">
                  {[
                    { label: 'Trade Notifications', desc: 'Get notified for every trade execution' },
                    { label: 'Bot Alerts', desc: 'Notifications for bot activities' },
                    { label: 'Agent Insights', desc: 'AI agent analysis notifications' },
                    { label: 'Price Alerts', desc: 'Price movement notifications' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-neutral-700 rounded-lg">
                      <div>
                        <span className="text-white block">{item.label}</span>
                        <span className="text-gray-400 text-sm">{item.desc}</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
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
                      <Shield size={20} className="text-green-400" />
                      <div>
                        <span className="text-white block">Two-Factor Authentication</span>
                        <span className="text-gray-400 text-sm">Add extra security to your account</span>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm">Enable</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-neutral-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Lock size={20} className="text-blue-400" />
                      <div>
                        <span className="text-white block">Change Password</span>
                        <span className="text-gray-400 text-sm">Update your account password</span>
                      </div>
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
                  <button onClick={() => setTheme('dark')} className={`p-6 rounded-xl border-2 transition-colors ${theme === 'dark' ? 'border-blue-500 bg-blue-500/10' : 'border-neutral-700 hover:border-neutral-600'}`}>
                    <div className="w-full h-20 rounded-lg bg-neutral-900 mb-4" />
                    <span className="text-white font-medium">Dark Theme</span>
                    <span className="block text-gray-500 text-sm">Default dark mode</span>
                  </button>
                  <button onClick={() => setTheme('light')} className={`p-6 rounded-xl border-2 transition-colors ${theme === 'light' ? 'border-blue-500 bg-blue-500/10' : 'border-neutral-700 hover:border-neutral-600'}`}>
                    <div className="w-full h-20 rounded-lg bg-gray-200 mb-4" />
                    <span className="text-white font-medium">Light Theme</span>
                    <span className="block text-gray-500 text-sm">Bright mode</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-xl">Language</h2>
                <div className="space-y-2">
                  {[
                    { lang: 'العربية', flag: '🇸🇦', active: true },
                    { lang: 'English', flag: '🇺🇸', active: false },
                    { lang: 'Türkçe', flag: '🇹🇷', active: false },
                  ].map((item, i) => (
                    <button key={i} className={`w-full flex items-center gap-3 p-4 rounded-xl ${item.active ? 'bg-blue-600 border-2 border-blue-500' : 'bg-neutral-800 border-2 border-neutral-700 hover:border-neutral-600'}`}>
                      <span className="text-2xl">{item.flag}</span>
                      <span className="text-white font-medium">{item.lang}</span>
                      {item.active && <Check size={18} className="text-blue-200 ml-auto" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-neutral-700">
              <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
                <Save size={18} /> Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}