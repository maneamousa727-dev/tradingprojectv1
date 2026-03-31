'use client';

import { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  Users, DollarSign, TrendingUp, Bot, Activity, Shield, Settings, Bell,
  Search, Plus, Edit, Trash2, Eye, Ban, Check, X, ChevronDown, RefreshCw,
  CreditCard, BarChart3, PieChart, Globe, Lock, Unlock
} from 'lucide-react';

interface AdminStats {
  users: { total: number; active: number; newToday: number; byPlan: Record<string, number> };
  revenue: { total: number; mrr: number; today: number; thisMonth: number };
  trading: { totalTrades: number; activeBots: number; totalVolume: number };
  system: { uptime: number; apiCalls: number; errorRate: number };
}

interface User {
  id: string;
  email: string;
  name: string;
  plan: string;
  status: string;
  joinedAt: string;
  lastLogin: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [statsRes, usersRes] = await Promise.all([
        fetch('/api/admin?action=stats'),
        fetch('/api/admin?action=users')
      ]);
      const statsData = await statsRes.json();
      const usersData = await usersRes.json();
      setStats(statsData);
      setUsers(usersData);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredUsers = users.filter(u => 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const revenueChartOption = {
    tooltip: { trigger: 'axis' as const },
    grid: { left: 50, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: 'category',
      data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      axisLine: { lineStyle: { color: '#333' } },
      axisLabel: { color: '#666' }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#333' } },
      axisLabel: { color: '#666' },
      splitLine: { lineStyle: { color: '#222' } }
    },
    series: [{
      type: 'bar',
      data: [3200, 4500, 5800, 6200, 7500, 8950],
      itemStyle: { color: '#3B82F6', borderRadius: [4, 4, 0, 0] }
    }]
  };

  const planDistChartOption = {
    tooltip: { trigger: 'item' as const },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: stats ? [
        { value: stats.users.byPlan.free, name: 'Free', itemStyle: { color: '#6B7280' } },
        { value: stats.users.byPlan.basic, name: 'Basic', itemStyle: { color: '#3B82F6' } },
        { value: stats.users.byPlan.pro, name: 'Pro', itemStyle: { color: '#8B5CF6' } },
        { value: stats.users.byPlan.enterprise, name: 'Enterprise', itemStyle: { color: '#F59E0B' } },
      ] : [],
      label: { show: true, color: '#fff' }
    }]
  };

  if (isLoading || !stats) {
    return (
      <div className="h-screen bg-neutral-900 flex items-center justify-center">
        <RefreshCw className="animate-spin text-blue-500" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-900">
      {/* Header */}
      <header className="bg-neutral-800 border-b border-neutral-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="text-red-400" size={24} />
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchData} className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg">
              <RefreshCw size={18} />
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-700 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold">A</div>
              <span className="text-white text-sm">Admin</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-neutral-800 border-r border-neutral-700 min-h-[calc(100vh-64px)]">
          <nav className="p-4 space-y-1">
            {[
              { id: 'overview', icon: Activity, label: 'Overview' },
              { id: 'users', icon: Users, label: 'Users' },
              { id: 'subscriptions', icon: CreditCard, label: 'Subscriptions' },
              { id: 'revenue', icon: DollarSign, label: 'Revenue' },
              { id: 'trading', icon: TrendingUp, label: 'Trading' },
              { id: 'settings', icon: Settings, label: 'Settings' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  activeTab === item.id
                    ? 'bg-red-600/20 text-red-400 border border-red-600/30'
                    : 'text-gray-400 hover:bg-neutral-700 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Users', value: stats.users.total, icon: Users, color: 'blue', sub: `${stats.users.active} active` },
                  { label: 'Monthly Revenue', value: `$${stats.revenue.mrr.toLocaleString()}`, icon: DollarSign, color: 'green', sub: `+$${stats.revenue.today} today` },
                  { label: 'Active Bots', value: stats.trading.activeBots, icon: Bot, color: 'purple', sub: `${stats.trading.totalTrades} trades` },
                  { label: 'System Uptime', value: `${stats.system.uptime}%`, icon: Globe, color: 'orange', sub: `${stats.system.errorRate}% errors` },
                ].map((stat, i) => (
                  <div key={i} className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`p-2 rounded-lg ${stat.color === 'blue' ? 'bg-blue-500/20 text-blue-400' : stat.color === 'green' ? 'bg-green-500/20 text-green-400' : stat.color === 'purple' ? 'bg-purple-500/20 text-purple-400' : 'bg-orange-500/20 text-orange-400'}`}>
                        <stat.icon size={18} />
                      </div>
                    </div>
                    <div className="text-gray-400 text-sm mb-1">{stat.label}</div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
                  <h3 className="text-white font-semibold mb-4">Monthly Revenue</h3>
                  <ReactECharts option={revenueChartOption} style={{ height: 250 }} opts={{ renderer: 'canvas' }} />
                </div>
                <div className="bg-neutral-800 rounded-xl p-5 border border-neutral-700">
                  <h3 className="text-white font-semibold mb-4">Plan Distribution</h3>
                  <ReactECharts option={planDistChartOption} style={{ height: 250 }} opts={{ renderer: 'canvas' }} />
                </div>
              </div>

              {/* Recent Users */}
              <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-neutral-700">
                  <h3 className="text-white font-semibold">Recent Users</h3>
                  <button onClick={() => setActiveTab('users')} className="text-blue-400 text-sm hover:underline">View All</button>
                </div>
                <table className="w-full">
                  <thead className="bg-neutral-750">
                    <tr className="text-left text-gray-500 text-xs">
                      <th className="p-3">User</th>
                      <th className="p-3">Plan</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-700">
                    {users.slice(0, 5).map((user) => (
                      <tr key={user.id} className="hover:bg-neutral-750">
                        <td className="p-3">
                          <div className="text-white font-medium">{user.name}</div>
                          <div className="text-gray-500 text-xs">{user.email}</div>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            user.plan === 'enterprise' ? 'bg-yellow-600/20 text-yellow-400' :
                            user.plan === 'pro' ? 'bg-purple-600/20 text-purple-400' :
                            user.plan === 'basic' ? 'bg-blue-600/20 text-blue-400' :
                            'bg-gray-600/20 text-gray-400'
                          }`}>
                            {user.plan}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-xs ${user.status === 'active' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-3 text-gray-400 text-sm">{user.joinedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">User Management</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
                  <Plus size={16} /> Add User
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-800 text-white rounded-lg pl-10 pr-4 py-2 border border-neutral-700"
                  />
                </div>
              </div>

              <div className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-neutral-750">
                    <tr className="text-left text-gray-500 text-xs">
                      <th className="p-4">User</th>
                      <th className="p-4">Plan</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Joined</th>
                      <th className="p-4">Last Login</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-700">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-neutral-750">
                        <td className="p-4">
                          <div className="text-white font-medium">{user.name}</div>
                          <div className="text-gray-500 text-xs">{user.email}</div>
                        </td>
                        <td className="p-4">
                          <select defaultValue={user.plan} className="bg-neutral-700 text-white text-xs rounded px-2 py-1 border-none">
                            <option value="free">Free</option>
                            <option value="basic">Basic</option>
                            <option value="pro">Pro</option>
                            <option value="enterprise">Enterprise</option>
                          </select>
                        </td>
                        <td className="p-4">
                          <button className={`px-2 py-0.5 rounded text-xs ${user.status === 'active' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
                            {user.status}
                          </button>
                        </td>
                        <td className="p-4 text-gray-400 text-sm">{user.joinedAt}</td>
                        <td className="p-4 text-gray-400 text-sm">{user.lastLogin}</td>
                        <td className="p-4">
                          <div className="flex gap-1">
                            <button className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
                              <Eye size={14} />
                            </button>
                            <button className="p-1.5 text-gray-400 hover:text-white hover:bg-neutral-700 rounded">
                              <Edit size={14} />
                            </button>
                            <button className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-600/20 rounded">
                              <Ban size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'subscriptions' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Subscription Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Free', price: '$0', users: stats.users.byPlan.free, features: ['Demo Trading', 'Basic Charts'] },
                  { name: 'Basic', price: '$29/mo', users: stats.users.byPlan.basic, features: ['Real Trading', '3 Bots', 'Basic Support'] },
                  { name: 'Pro', price: '$79/mo', users: stats.users.byPlan.pro, features: ['All Features', '10 Bots', 'AI Analysis', 'Priority Support'] },
                  { name: 'Enterprise', price: '$199/mo', users: stats.users.byPlan.enterprise, features: ['Unlimited Everything', 'Custom Features', 'Dedicated Support'] },
                ].map((plan, i) => (
                  <div key={i} className="bg-neutral-800 rounded-xl border border-neutral-700 p-5">
                    <h3 className="text-white font-bold text-lg mb-2">{plan.name}</h3>
                    <div className="text-2xl font-bold text-blue-400 mb-4">{plan.price}</div>
                    <div className="text-gray-500 text-sm mb-3">{plan.users} users</div>
                    <ul className="space-y-1">
                      {plan.features.map((f, j) => (
                        <li key={j} className="text-gray-400 text-sm flex items-center gap-2">
                          <Check size={14} className="text-green-400" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">System Settings</h2>
              <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-neutral-700 rounded-lg">
                  <div>
                    <div className="text-white font-medium">Maintenance Mode</div>
                    <div className="text-gray-500 text-sm">Temporarily disable user access</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-neutral-600 rounded-full peer peer-checked:bg-red-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-neutral-700 rounded-lg">
                  <div>
                    <div className="text-white font-medium">Registration Open</div>
                    <div className="text-gray-500 text-sm">Allow new user registrations</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-neutral-600 rounded-full peer peer-checked:bg-green-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-neutral-700 rounded-lg">
                  <div>
                    <div className="text-white font-medium">API Rate Limiting</div>
                    <div className="text-gray-500 text-sm">Limit API requests per user</div>
                  </div>
                  <input type="number" defaultValue={100} className="w-20 bg-neutral-600 text-white rounded px-2 py-1 text-sm border-none" />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}