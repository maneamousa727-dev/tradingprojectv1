'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useTradingStore } from '@/stores/tradingStore';
import { User, Key, Bell, Shield, Globe, Palette, Database, Link, Save } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const { mode, setMode } = useTradingStore();
  const [activeTab, setActiveTab] = useState('account');

  const tabs = [
    { id: 'account', label: 'الحساب', icon: User },
    { id: 'api', label: 'مفاتيح API', icon: Key },
    { id: 'notifications', label: 'الإشعارات', icon: Bell },
    { id: 'security', label: 'الأمان', icon: Shield },
    { id: 'appearance', label: 'المظهر', icon: Palette },
    { id: 'language', label: 'اللغة', icon: Globe },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">الإعدادات</h1>

        <div className="flex gap-6">
          <div className="w-48 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 bg-neutral-800 rounded-lg p-6">
            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold mb-4">معلومات الحساب</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">الاسم</label>
                    <input type="text" defaultValue="المستخدم" className="w-full bg-neutral-700 text-white rounded px-3 py-2 border-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">البريد الإلكتروني</label>
                    <input type="email" defaultValue="user@example.com" className="w-full bg-neutral-700 text-white rounded px-3 py-2 border-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">الهاتف</label>
                    <input type="tel" placeholder="+966..." className="w-full bg-neutral-700 text-white rounded px-3 py-2 border-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">المنطقة الزمنية</label>
                    <select className="w-full bg-neutral-700 text-white rounded px-3 py-2 border-none">
                      <option>Africa/Cairo (GMT+2)</option>
                      <option>Asia/Riyadh (GMT+3)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-700">
                  <h3 className="text-white font-medium mb-3">وضع التداول الافتراضي</h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setMode('DEMO')}
                      className={`flex-1 p-4 rounded-lg border-2 transition-colors ${
                        mode === 'DEMO' ? 'border-orange-500 bg-orange-500/10' : 'border-neutral-700 hover:border-neutral-600'
                      }`}
                    >
                      <span className="block text-white font-medium">التداول التجريبي</span>
                      <span className="text-sm text-gray-400">تداول بدون مخاطر</span>
                    </button>
                    <button
                      onClick={() => setMode('REAL')}
                      className={`flex-1 p-4 rounded-lg border-2 transition-colors ${
                        mode === 'REAL' ? 'border-green-500 bg-green-500/10' : 'border-neutral-700 hover:border-neutral-600'
                      }`}
                    >
                      <span className="block text-white font-medium">التداول الحقيقي</span>
                      <span className="text-sm text-gray-400">تداول بأموال حقيقية</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-white font-semibold">مفاتيح Binance API</h2>
                  <button className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">
                    إضافة مفتاح جديد
                  </button>
                </div>
                <div className="p-4 bg-neutral-700 rounded text-center">
                  <Key size={32} className="text-gray-500 mx-auto mb-2" />
                  <p className="text-gray-400">لا توجد مفاتيح API مضافة</p>
                  <p className="text-gray-500 text-sm mt-1">أضف مفتاح Binance API للتداول الحقيقي</p>
                </div>
                <div className="bg-yellow-600/20 border border-yellow-600 rounded p-4">
                  <p className="text-yellow-400 text-sm">
                    ⚠️的安全性: لا تشارك مفاتيح API الخاصة بك مع أي شخص. نحتفظ بمفاتيحك مشفرة بأمان.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h2 className="text-white font-semibold mb-4">إعدادات الإشعارات</h2>
                {[
                  { label: 'إشعارات الصفقات', desc: 'تلقي إشعار عند كل صفقة' },
                  { label: 'إشعارات الأرباح', desc: 'تلقي إشعار عند الوصول لهدف الربح' },
                  { label: 'إشعارات وقف الخسارة', desc: 'تلقي إشعار عند تفعيل Stop Loss' },
                  { label: 'إشعارات البوتات', desc: 'تلقي تحديثات عن أداء البوتات' },
                  { label: 'إشعارات الإشارات', desc: 'تلقي إشارات التداول الجديدة' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-neutral-700 rounded">
                    <div>
                      <span className="text-white block">{item.label}</span>
                      <span className="text-gray-400 text-sm">{item.desc}</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-neutral-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold mb-4">إعدادات الأمان</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-neutral-700 rounded">
                    <div className="flex items-center gap-3">
                      <Shield size={20} className="text-green-400" />
                      <div>
                        <span className="text-white block">المصادقة الثنائية (2FA)</span>
                        <span className="text-gray-400 text-sm">إضافة طبقة أمان إضافية</span>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-green-600 text-white rounded text-sm">تفعيل</button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-neutral-700 rounded">
                    <div className="flex items-center gap-3">
                      <Key size={20} className="text-blue-400" />
                      <div>
                        <span className="text-white block">كلمة المرور</span>
                        <span className="text-gray-400 text-sm">تغيير كلمة المرور</span>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-neutral-600 text-white rounded text-sm">تغيير</button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-neutral-700 rounded">
                    <div className="flex items-center gap-3">
                      <Database size={20} className="text-purple-400" />
                      <div>
                        <span className="text-white block">جلسات الدخول</span>
                        <span className="text-gray-400 text-sm">إدارة الجلسات النشطة</span>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-neutral-600 text-white rounded text-sm">عرض</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-4">
                <h2 className="text-white font-semibold mb-4">المظهر</h2>
                <div className="grid grid-cols-3 gap-4">
                  {['داكن (افتراضي)', 'فاتح', 'أسود'].map((theme, i) => (
                    <button
                      key={i}
                      className={`p-4 rounded-lg border-2 ${
                        i === 0 ? 'border-blue-500 bg-blue-500/10' : 'border-neutral-700 hover:border-neutral-600'
                      }`}
                    >
                      <div className={`w-full h-12 rounded mb-2 ${i === 0 ? 'bg-neutral-800' : i === 1 ? 'bg-gray-200' : 'bg-black'}`} />
                      <span className="text-white text-sm">{theme}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="space-y-4">
                <h2 className="text-white font-semibold mb-4">اللغة</h2>
                <div className="space-y-2">
                  {[
                    { lang: 'العربية', flag: '🇸🇦', dir: 'rtl' },
                    { lang: 'English', flag: '🇺🇸', dir: 'ltr' },
                    { lang: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
                  ].map((item, i) => (
                    <button
                      key={i}
                      className={`w-full flex items-center gap-3 p-3 rounded ${
                        i === 0 ? 'bg-blue-600' : 'bg-neutral-700 hover:bg-neutral-600'
                      }`}
                    >
                      <span className="text-lg">{item.flag}</span>
                      <span className="text-white">{item.lang}</span>
                      {i === 0 && <span className="mr-auto text-xs text-blue-200">(افتراضي)</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-neutral-700">
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                <Save size={18} />
                حفظ التغييرات
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}