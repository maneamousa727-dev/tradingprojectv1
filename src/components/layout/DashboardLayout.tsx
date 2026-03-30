'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  LineChart, 
  Bot, 
  Copy, 
  Briefcase, 
  Bell, 
  Settings, 
  Wallet,
  TrendingUp,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { useTradingStore } from '@/stores/tradingStore';

const NAV_ITEMS = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'لوحة التحكم' },
  { href: '/dashboard/trading', icon: LineChart, label: 'التداول' },
  { href: '/dashboard/bots', icon: Bot, label: 'البوتات' },
  { href: '/dashboard/charts', icon: LineChart, label: 'الشارت' },
  { href: '/dashboard/copy', icon: Copy, label: 'النسخ' },
  { href: '/dashboard/portfolio', icon: Briefcase, label: 'المحفظة' },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { mode, setMode } = useTradingStore();

  return (
    <div className="min-h-screen bg-neutral-900 flex">
      <aside className="w-64 bg-neutral-800 border-r border-neutral-700 flex flex-col">
        <div className="p-4 border-b border-neutral-700">
          <h1 className="text-xl font-bold text-white">TradeFlow Pro</h1>
          <p className="text-xs text-gray-400">Max Edition</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-neutral-700">
          <Link
            href="/dashboard/signals"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-neutral-700 hover:text-white transition-colors"
          >
            <Bell size={18} />
            <span>الإشارات</span>
          </Link>
          <Link
            href="/dashboard/backtest"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-neutral-700 hover:text-white transition-colors"
          >
            <TrendingUp size={18} />
            <span>الاختبار التاريخي</span>
          </Link>
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-neutral-700 hover:text-white transition-colors"
          >
            <Settings size={18} />
            <span>الإعدادات</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-14 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMode(mode === 'DEMO' ? 'REAL' : 'DEMO')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                mode === 'DEMO' 
                  ? 'bg-orange-600/20 text-orange-400 hover:bg-orange-600/30' 
                  : 'bg-green-600/20 text-green-400 hover:bg-green-600/30'
              }`}
            >
              <Wallet size={16} />
              {mode === 'DEMO' ? 'تجريبي' : 'حقيقي'}
              <ChevronDown size={14} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
              <Bell size={18} />
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-neutral-700 hover:bg-neutral-600 rounded">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
                ع
              </div>
              <span className="text-white text-sm">المستخدم</span>
              <ChevronDown size={14} className="text-gray-400" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}