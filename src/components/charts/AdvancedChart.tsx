'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption, ECharts } from 'echarts';
import { useChartStore } from '@/stores/chartStore';
import { useTradingStore } from '@/stores/tradingStore';
import { CandleData } from '@/types/trading';

interface AdvancedChartProps {
  height?: string;
  symbol?: string;
  timeframe?: string;
  showIndicators?: boolean;
  showTrades?: boolean;
  onDataUpdate?: (data: CandleData[]) => void;
}

export function AdvancedChart({ 
  height = '100%', 
  symbol: propSymbol, 
  timeframe: propTimeframe,
  showIndicators = true,
  showTrades = true,
  onDataUpdate
}: AdvancedChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<ECharts | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  
  const { data, symbol: storeSymbol, timeframe: storeTimeframe, setData } = useChartStore();
  const { positions, currentPair, fetchKlinesFromBinance, activeApiConfig } = useTradingStore();
  
  const symbol = propSymbol || storeSymbol || currentPair;
  const timeframe = propTimeframe || storeTimeframe;

  const generateRealisticData = useCallback((): CandleData[] => {
    const basePrice = symbol.includes('BTC') ? 45000 : symbol.includes('ETH') ? 2400 : symbol.includes('SOL') ? 120 : 100;
    const now = Date.now();
    const intervalMs = timeframe === '1m' ? 60000 : timeframe === '5m' ? 300000 : timeframe === '15m' ? 900000 : timeframe === '1H' ? 3600000 : timeframe === '4H' ? 14400000 : timeframe === '1D' ? 86400000 : 3600000;
    const result: CandleData[] = [];
    
    let lastClose = basePrice;
    for (let i = 200; i >= 0; i--) {
      const time = now - i * intervalMs;
      const volatility = basePrice * 0.015;
      const trend = Math.sin(i / 20) * volatility * 0.5;
      const noise = (Math.random() - 0.5) * volatility;
      const open = lastClose;
      const close = open + trend + noise;
      const highExtra = Math.random() * volatility * 0.3;
      const lowExtra = Math.random() * volatility * 0.3;
      const high = Math.max(open, close) + highExtra;
      const low = Math.min(open, close) - lowExtra;
      const volume = Math.random() * 1000 + 200 + Math.abs(close - open) * 10;
      
      result.push({
        time: Math.floor(time / 1000),
        open,
        high,
        low,
        close,
        volume
      });
      lastClose = close;
    }
    
    return result;
  }, [symbol, timeframe]);

  useEffect(() => {
    if (data.length === 0) {
      const newData = generateRealisticData();
      setData(newData);
      onDataUpdate?.(newData);
    }
  }, [data.length, generateRealisticData, setData, onDataUpdate]);

  useEffect(() => {
    if (!chartRef.current || data.length === 0) return;

    if (!chartInstanceRef.current) {
      chartInstanceRef.current = echarts.init(chartRef.current, 'dark', {
        renderer: 'canvas',
        useDirtyRect: true,
      });
    }

    const chart = chartInstanceRef.current;

    const candlestickData = data.map(d => [d.open, d.close, d.low, d.high]);
    const timeData = data.map(d => {
      const date = new Date(d.time * 1000);
      return date.toLocaleString('en-US', { 
        month: 'short', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    });
    
    const closeData = data.map(d => d.close);
    const volumeData = data.map(d => ({
      value: d.volume,
      itemStyle: {
        color: d.close >= d.open ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)'
      }
    }));

    const series: any[] = [
      {
        name: 'Price',
        type: 'candlestick',
        data: candlestickData,
        xAxisIndex: 0,
        yAxisIndex: 0,
        itemStyle: {
          color: '#22C55E',
          color0: '#EF4444',
          borderColor: '#22C55E',
          borderColor0: '#EF4444'
        }
      },
      {
        name: 'Volume',
        type: 'bar',
        data: volumeData,
        xAxisIndex: 1,
        yAxisIndex: 1,
        barWidth: '60%'
      }
    ];

    if (showIndicators) {
      const ma20 = calculateMA(closeData, 20);
      const ma50 = calculateMA(closeData, 50);
      const ma200 = calculateMA(closeData, 200);
      const ema12 = calculateEMA(closeData, 12);
      const ema26 = calculateEMA(closeData, 26);
      const macdLine = ema12.map((v, i) => v - ema26[i]);
      const signalLine = calculateEMA(macdLine, 9);
      const macdHistogram = macdLine.map((v, i) => v - signalLine[i]);
      const rsi = calculateRSI(closeData, 14);
      const bb = calculateBollingerBands(closeData, 20, 2);

      series.push(
        { name: 'MA20', type: 'line', data: ma20, xAxisIndex: 0, yAxisIndex: 0, smooth: true, showSymbol: false, lineStyle: { color: '#F59E0B', width: 1.5 } },
        { name: 'MA50', type: 'line', data: ma50, xAxisIndex: 0, yAxisIndex: 0, smooth: true, showSymbol: false, lineStyle: { color: '#3B82F6', width: 1.5 } },
        { name: 'MA200', type: 'line', data: ma200, xAxisIndex: 0, yAxisIndex: 0, smooth: true, showSymbol: false, lineStyle: { color: '#8B5CF6', width: 1.5 } },
        { name: 'BB Upper', type: 'line', data: bb.upper, xAxisIndex: 0, yAxisIndex: 0, smooth: true, showSymbol: false, lineStyle: { color: 'rgba(255,255,255,0.2)', width: 1 }, areaStyle: { opacity: 0 } },
        { name: 'BB Lower', type: 'line', data: bb.lower, xAxisIndex: 0, yAxisIndex: 0, smooth: true, showSymbol: false, lineStyle: { color: 'rgba(255,255,255,0.2)', width: 1 }, areaStyle: { color: 'rgba(255,255,255,0.03)' } },
        { name: 'MACD', type: 'line', data: macdLine, xAxisIndex: 2, yAxisIndex: 2, showSymbol: false, lineStyle: { color: '#3B82F6', width: 1.5 } },
        { name: 'Signal', type: 'line', data: signalLine, xAxisIndex: 2, yAxisIndex: 2, showSymbol: false, lineStyle: { color: '#F59E0B', width: 1.5 } },
        { name: 'Histogram', type: 'bar', data: macdHistogram.map(v => ({ value: v, itemStyle: { color: v >= 0 ? '#22C55E' : '#EF4444' } })), xAxisIndex: 2, yAxisIndex: 2, barWidth: '60%' },
        { name: 'RSI', type: 'line', data: rsi, xAxisIndex: 3, yAxisIndex: 3, showSymbol: false, lineStyle: { color: '#A855F7', width: 1.5 } }
      );
    }

    if (showTrades && positions.length > 0) {
      const tradeMarkers = positions.map((pos) => ({
        coord: [timeData[timeData.length - 1], pos.entryPrice],
        value: pos.entryPrice,
        itemStyle: { color: pos.side === 'LONG' ? '#22C55E' : '#EF4444' },
        symbol: pos.side === 'LONG' ? 'triangle' : 'triangle',
        symbolRotate: pos.side === 'LONG' ? 0 : 180,
        symbolSize: 20,
        label: {
          show: true,
          position: pos.side === 'LONG' ? 'bottom' : 'top',
          formatter: `${pos.side}\n${pos.entryPrice.toFixed(2)}`,
          color: '#fff',
          fontSize: 10,
          backgroundColor: pos.side === 'LONG' ? '#22C55E' : '#EF4444',
          padding: [4, 8],
          borderRadius: 4
        }
      }));

      series[0].markPoint = { data: tradeMarkers, animation: true };

      if (positions.some(p => p.stopLoss)) {
        const slLines = positions.filter(p => p.stopLoss).map(pos => ({
          xAxis: timeData[0],
          yAxis: pos.stopLoss,
          lineStyle: { color: '#EF4444', width: 1, type: 'dashed' as const },
          label: { show: true, formatter: `SL: ${pos.stopLoss?.toFixed(2)}`, position: 'start' as const, color: '#EF4444', fontSize: 10 }
        }));
        series[0].markLine = { data: slLines, silent: true };
      }

      if (positions.some(p => p.takeProfit)) {
        const tpLines = positions.filter(p => p.takeProfit).map(pos => ({
          xAxis: timeData[0],
          yAxis: pos.takeProfit,
          lineStyle: { color: '#22C55E', width: 1, type: 'dashed' as const },
          label: { show: true, formatter: `TP: ${pos.takeProfit?.toFixed(2)}`, position: 'start' as const, color: '#22C55E', fontSize: 10 }
        }));
        series[0].markLine = { data: [...(series[0].markLine?.data || []), ...tpLines], silent: true };
      }
    }

    const option: EChartsOption = {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 300,
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          crossStyle: { color: '#3B82F6' }
        },
        backgroundColor: 'rgba(20, 20, 20, 0.95)',
        borderColor: '#333',
        borderWidth: 1,
        textStyle: { color: '#fff', fontSize: 12 },
        formatter: (params: any) => {
          if (!Array.isArray(params) || params.length === 0) return '';
          const candle = params[0];
          if (!candle) return '';
          return `
            <div style="font-family: monospace">
              <div style="margin-bottom: 8px; font-weight: bold">${timeData[candle.dataIndex]}</div>
              <div>O: ${candle.data[1]?.toFixed(2) || 'N/A'}</div>
              <div>H: ${candle.data[4]?.toFixed(2) || 'N/A'}</div>
              <div>L: ${candle.data[3]?.toFixed(2) || 'N/A'}</div>
              <div>C: ${candle.data[2]?.toFixed(2) || 'N/A'}</div>
            </div>
          `;
        }
      },
      axisPointer: {
        link: [{ xAxisIndex: 'all' }],
        label: { backgroundColor: '#3B82F6' }
      },
      grid: [
        { left: '60', right: '20', top: '5%', height: '55%' },
        { left: '60', right: '20', top: '68%', height: '10%' },
        { left: '60', right: '20', top: '82%', height: '8%' },
        { left: '60', right: '20', top: '92%', height: '5%' }
      ],
      xAxis: [
        {
          type: 'category', data: timeData, gridIndex: 0,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { show: false }, splitLine: { show: false }
        },
        {
          type: 'category', data: timeData, gridIndex: 1,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { show: false }, splitLine: { show: false }
        },
        {
          type: 'category', data: timeData, gridIndex: 2,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { show: false }, splitLine: { show: false }
        },
        {
          type: 'category', data: timeData, gridIndex: 3,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { color: '#666', fontSize: 10 }, splitLine: { show: false }
        }
      ],
      yAxis: [
        {
          scale: true, gridIndex: 0, position: 'right',
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { color: '#888', fontSize: 10 },
          splitLine: { lineStyle: { color: '#1a1a1a' } }
        },
        {
          scale: true, gridIndex: 1, position: 'right',
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { show: false }, splitLine: { show: false }
        },
        {
          scale: true, gridIndex: 2, position: 'right',
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { color: '#888', fontSize: 9 },
          splitLine: { lineStyle: { color: '#1a1a1a' } }
        },
        {
          scale: false, gridIndex: 3, position: 'right', min: 0, max: 100,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false }, axisLabel: { color: '#888', fontSize: 9 },
          splitLine: { show: true, lineStyle: { color: '#333' } }
        }
      ],
      dataZoom: [
        { type: 'inside', xAxisIndex: [0, 1, 2, 3], start: 70, end: 100 },
        {
          show: true, xAxisIndex: [0, 1, 2, 3], type: 'slider',
          bottom: 0, height: 20, start: 70, end: 100,
          borderColor: '#333', fillerColor: 'rgba(59, 130, 246, 0.15)',
          handleStyle: { color: '#3B82F6' }, textStyle: { color: '#666' }
        }
      ],
      series
    };

    chart.setOption(option, true);

    return () => {
      // Cleanup
    };
  }, [data, positions, showIndicators, showTrades]);

  useEffect(() => {
    if (!chartRef.current) return;

    resizeObserverRef.current = new ResizeObserver(() => {
      chartInstanceRef.current?.resize();
    });
    resizeObserverRef.current.observe(chartRef.current);

    return () => {
      resizeObserverRef.current?.disconnect();
    };
  }, []);

  return (
    <div ref={chartRef} style={{ width: '100%', height, minHeight: 400 }} className="chart-container" />
  );
}

function calculateMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) { result.push(null); }
    else { result.push(data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0) / period); }
  }
  return result;
}

function calculateEMA(data: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const result = [data[0]];
  for (let i = 1; i < data.length; i++) { result.push(data[i] * k + result[i - 1] * (1 - k)); }
  return result;
}

function calculateRSI(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period) { result.push(null); continue; }
    let gains = 0, losses = 0;
    for (let j = i - period + 1; j <= i; j++) {
      const change = data[j] - data[j - 1];
      if (change > 0) gains += change;
      else losses -= change;
    }
    const avgGain = gains / period;
    const avgLoss = losses / period;
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    result.push(100 - (100 / (1 + rs)));
  }
  return result;
}

function calculateBollingerBands(data: number[], period: number, stdDev: number) {
  const ma = calculateMA(data, period);
  const upper: (number | null)[] = [];
  const lower: (number | null)[] = [];
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1 || ma[i] === null) { upper.push(null); lower.push(null); }
    else {
      const slice = data.slice(i - period + 1, i + 1);
      const mean = ma[i]!;
      const variance = slice.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / period;
      const std = Math.sqrt(variance);
      upper.push(mean + stdDev * std);
      lower.push(mean - stdDev * std);
    }
  }
  return { upper, lower, middle: ma };
}