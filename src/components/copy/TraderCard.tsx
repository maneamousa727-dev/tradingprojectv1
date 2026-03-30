'use client';

import { useState } from 'react';
import { CopiedTrader } from '@/types/copy';
import { Copy, Star, MessageSquare, Eye, TrendingUp, Users } from 'lucide-react';

interface TraderCardProps {
  trader: CopiedTrader;
  isFollowing?: boolean;
  onFollow?: (traderId: string) => void;
  onUnfollow?: (traderId: string) => void;
}

export function TraderCard({ trader, isFollowing, onFollow, onUnfollow }: TraderCardProps) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="bg-neutral-800 rounded-lg p-4 hover:bg-neutral-750 transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
          {trader.name.charAt(0)}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-white font-medium">{trader.name}</h4>
            {trader.isVerified && (
              <span className="text-blue-400 text-xs">✓ موثق</span>
            )}
          </div>
          <p className="text-gray-400 text-sm line-clamp-1">{trader.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-4">
        <div>
          <span className="text-xs text-gray-500 block">العائد</span>
          <span className="text-green-400 font-medium">+{trader.returnRate}%</span>
        </div>
        <div>
          <span className="text-xs text-gray-500 block">نجاح</span>
          <span className="text-white">{trader.winRate}%</span>
        </div>
        <div>
          <span className="text-xs text-gray-500 block">صفقات</span>
          <span className="text-white">{trader.totalTrades}</span>
        </div>
        <div>
          <span className="text-xs text-gray-500 block">متابعون</span>
          <span className="text-white">{trader.followers.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={() => isFollowing ? onUnfollow?.(trader.id) : onFollow?.(trader.id)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded text-sm font-medium transition-colors ${
            isFollowing 
              ? 'bg-neutral-700 text-gray-300 hover:bg-red-600/20 hover:text-red-400' 
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <Copy size={14} />
          {isFollowing ? 'إلغاء المتابعة' : 'نسخ الصفقات'}
        </button>
        
        <button 
          onClick={() => setShowPreview(!showPreview)}
          className="px-3 py-2 bg-neutral-700 text-gray-400 hover:text-white rounded text-sm transition-colors"
        >
          <Eye size={14} />
        </button>
        
        <button className="px-3 py-2 bg-neutral-700 text-gray-400 hover:text-white rounded text-sm transition-colors">
          <MessageSquare size={14} />
        </button>
      </div>

      {showPreview && (
        <div className="mt-4 p-3 bg-neutral-700 rounded">
          <p className="text-xs text-gray-400 mb-2">آخر 5 صفقات:</p>
          <div className="space-y-2">
            {[1,2,3,4,5].map((i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-gray-300">BTC/USDT</span>
                <span className={i % 2 === 0 ? 'text-green-400' : 'text-red-400'}>
                  {i % 2 === 0 ? '+$125' : '-$45'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}