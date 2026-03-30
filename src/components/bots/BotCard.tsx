'use client';

import { useBotsStore } from '@/stores/botsStore';
import { Bot, BotType } from '@/types/bots';
import { 
  Bot as BotIcon, 
  Play, 
  Pause, 
  Square, 
  Settings, 
  Trash2, 
  TrendingUp, 
  Activity,
  Zap,
  Cpu
} from 'lucide-react';

const BOT_TYPE_CONFIG: Record<BotType, { icon: any; label: string; color: string; description: string }> = {
  DCA: { 
    icon: TrendingUp, 
    label: 'DCA Bot', 
    color: 'blue',
    description: 'متوسط التكلفة بالدولار'
  },
  GRID: { 
    icon: Activity, 
    label: 'Grid Bot', 
    color: 'purple',
    description: 'تداول الشبكة'
  },
  SIGNAL: { 
    icon: Zap, 
    label: 'Signal Bot', 
    color: 'yellow',
    description: 'إشارات التداول'
  },
  AI: { 
    icon: Cpu, 
    label: 'AI Bot', 
    color: 'green',
    description: 'ذكاء اصطناعي'
  },
};

interface BotCardProps {
  bot: Bot;
  onEdit?: (bot: Bot) => void;
  onDelete?: (id: string) => void;
}

export function BotCard({ bot, onEdit, onDelete }: BotCardProps) {
  const { startBot, stopBot, pauseBot } = useBotsStore();
  const config = BOT_TYPE_CONFIG[bot.type];
  const Icon = config.icon;

  const colorClasses = {
    blue: 'border-blue-500 bg-blue-500/10',
    purple: 'border-purple-500 bg-purple-500/10',
    yellow: 'border-yellow-500 bg-yellow-500/10',
    green: 'border-green-500 bg-green-500/10',
  };

  const statusClasses = {
    RUNNING: 'bg-green-600',
    PAUSED: 'bg-yellow-600',
    STOPPED: 'bg-gray-600',
    ERROR: 'bg-red-600',
  };

  const statusLabels = {
    RUNNING: 'قيد التشغيل',
    PAUSED: 'متوقف مؤقتاً',
    STOPPED: 'متوقف',
    ERROR: 'خطأ',
  };

  return (
    <div className={`bg-neutral-800 rounded-lg border-l-4 ${colorClasses[config.color as keyof typeof colorClasses]} p-4`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-${config.color}-500/20`}>
            <Icon className={`text-${config.color}-400`} size={20} />
          </div>
          <div>
            <h4 className="text-white font-medium">{bot.name}</h4>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>{bot.symbol}</span>
              <span>•</span>
              <span>{config.label}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${statusClasses[bot.status]}`} />
          <span className="text-xs text-gray-400">{statusLabels[bot.status]}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-4">
        <div>
          <span className="text-xs text-gray-500 block">الأرباح</span>
          <span className={`text-sm font-medium ${bot.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {bot.totalProfit >= 0 ? '+' : ''}${bot.totalProfit.toFixed(2)}
          </span>
        </div>
        <div>
          <span className="text-xs text-gray-500 block">العائد</span>
          <span className={`text-sm font-medium ${bot.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {((bot.totalProfit / bot.baseOrderSize) * 100).toFixed(1)}%
          </span>
        </div>
        <div>
          <span className="text-xs text-gray-500 block">الصفقات</span>
          <span className="text-sm text-white">{bot.dealsCount}</span>
        </div>
        <div>
          <span className="text-xs text-gray-500 block">نسبة النجاح</span>
          <span className="text-sm text-white">{bot.winRate}%</span>
        </div>
      </div>

      <div className="flex gap-2">
        {bot.status === 'STOPPED' || bot.status === 'ERROR' ? (
          <button 
            onClick={() => startBot(bot.id)}
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
          >
            <Play size={14} /> تشغيل
          </button>
        ) : bot.status === 'RUNNING' ? (
          <button 
            onClick={() => pauseBot(bot.id)}
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm transition-colors"
          >
            <Pause size={14} /> إيقاف مؤقت
          </button>
        ) : (
          <button 
            onClick={() => startBot(bot.id)}
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
          >
            <Play size={14} /> استئناف
          </button>
        )}
        
        <button 
          onClick={() => stopBot(bot.id)}
          className="px-3 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded text-sm transition-colors"
        >
          <Square size={14} />
        </button>
        
        <button 
          onClick={() => onEdit?.(bot)}
          className="px-3 py-2 bg-neutral-700 hover:bg-neutral-600 text-gray-400 rounded text-sm transition-colors"
        >
          <Settings size={14} />
        </button>
        
        <button 
          onClick={() => onDelete?.(bot.id)}
          className="px-3 py-2 bg-neutral-700 hover:bg-red-600/40 text-gray-400 hover:text-red-400 rounded text-sm transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}