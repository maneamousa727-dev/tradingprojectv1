'use client';

import { useState } from 'react';
import { useTradingStore } from '@/stores/tradingStore';
import { ArrowUpDown, Lock, Zap, Calculator } from 'lucide-react';

interface OrderFormProps {
  onSubmit?: (order: any) => void;
}

export function OrderPanel({ onSubmit }: OrderFormProps) {
  const { mode, currentPair } = useTradingStore();
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT' | 'STOP_LIMIT'>('LIMIT');
  const [price, setPrice] = useState('');
  const [amount, setAmount] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [showConfirm, setShowConfirm] = useState(true);

  const handleSubmit = () => {
    const order = {
      symbol: currentPair,
      side,
      type: orderType,
      price: orderType === 'MARKET' ? null : parseFloat(price),
      amount: parseFloat(amount),
      stopLoss: stopLoss ? parseFloat(stopLoss) : null,
      takeProfit: takeProfit ? parseFloat(takeProfit) : null,
      mode,
    };
    onSubmit?.(order);
  };

  const estimatedTotal = price && amount ? parseFloat(price) * parseFloat(amount) : 0;

  return (
    <div className="bg-neutral-800 rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white font-medium">{currentPair}</span>
          <span className={`text-xs px-2 py-0.5 rounded ${mode === 'DEMO' ? 'bg-orange-600' : 'bg-green-600'}`}>
            {mode === 'DEMO' ? 'تجريبي' : 'حقيقي'}
          </span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setSide('BUY')}
          className={`flex-1 py-2 rounded font-medium transition-colors ${
            side === 'BUY' 
              ? 'bg-green-600 text-white' 
              : 'bg-neutral-700 text-gray-400 hover:bg-neutral-600'
          }`}
        >
          شراء
        </button>
        <button
          onClick={() => setSide('SELL')}
          className={`flex-1 py-2 rounded font-medium transition-colors ${
            side === 'SELL' 
              ? 'bg-red-600 text-white' 
              : 'bg-neutral-700 text-gray-400 hover:bg-neutral-600'
          }`}
        >
          بيع
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs text-gray-400 mb-1">نوع الأمر</label>
          <select
            value={orderType}
            onChange={(e) => setOrderType(e.target.value as any)}
            className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none"
          >
            <option value="LIMIT">Limit</option>
            <option value="MARKET">Market</option>
            <option value="STOP_LIMIT">Stop Limit</option>
          </select>
        </div>

        {orderType !== 'MARKET' && (
          <div>
            <label className="block text-xs text-gray-400 mb-1">السعر</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        {orderType === 'STOP_LIMIT' && (
          <div>
            <label className="block text-xs text-gray-400 mb-1">سعر التفعيل</label>
            <input
              type="number"
              placeholder="0.00"
              className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        <div>
          <label className="block text-xs text-gray-400 mb-1">الكمية</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">وقف الخسارة</label>
            <input
              type="number"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              placeholder="0.00"
              className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">جني الأرباح</label>
            <input
              type="number"
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              placeholder="0.00"
              className="w-full bg-neutral-700 text-white rounded px-3 py-2 text-sm border-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {estimatedTotal > 0 && (
          <div className="bg-neutral-700 rounded p-3 flex justify-between text-sm">
            <span className="text-gray-400">الإجمالي المتوقع:</span>
            <span className="text-white font-medium">${estimatedTotal.toFixed(2)}</span>
          </div>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
        <input type="checkbox" checked={showConfirm} onChange={(e) => setShowConfirm(e.target.checked)} className="rounded" />
        تأكيد قبل التنفيذ
      </label>

      <button
        onClick={handleSubmit}
        disabled={!amount || (orderType !== 'MARKET' && !price)}
        className={`w-full py-3 rounded font-medium transition-colors ${
          side === 'BUY' 
            ? 'bg-green-600 hover:bg-green-700 disabled:bg-green-900' 
            : 'bg-red-600 hover:bg-red-700 disabled:bg-red-900'
        } text-white disabled:opacity-50`}
      >
        {side === 'BUY' ? 'شراء' : 'بيع'} {currentPair}
      </button>

      <div className="flex gap-2 text-xs text-gray-500">
        <button className="flex items-center gap-1 hover:text-gray-400">
          <Calculator size={12} /> حاسبة المخاطر
        </button>
        <button className="flex items-center gap-1 hover:text-gray-400">
          <Zap size={12} /> تداول سريع
        </button>
      </div>
    </div>
  );
}