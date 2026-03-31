'use client';

import { useEffect, useRef, useCallback } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption, ECharts } from 'echarts';
import { useChartStore } from '@/stores/chartStore';
import { useTradingStore } from '@/stores/tradingStore';

interface AdvancedChartProps {
  height?: string;
  showToolbar?: boolean;
}

export function AdvancedChart({ height = '100%', showToolbar = true }: AdvancedChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<ECharts | null>(null);
  
  const { data, symbol, timeframe, setData } = useChartStore();
  const { positions } = useTradingStore();

  const generateMockData = useCallback(() => {
    const basePrice = symbol === 'BTC/USDT' ? 45000 : symbol === 'ETH/USDT' ? 2400 : 120;
    const now = Date.now();
    const data = [];
    
    for (let i = 100; i >= 0; i--) {
      const time = now - i * 3600000;
      const volatility = basePrice * 0.02;
      const open = basePrice + (Math.random() - 0.5) * volatility;
      const close = open + (Math.random() - 0.5) * volatility;
      const high = Math.max(open, close) + Math.random() * volatility * 0.5;
      const low = Math.min(open, close) - Math.random() * volatility * 0.5;
      const volume = Math.random() * 1000 + 500;
      
      data.push({
        time: Math.floor(time / 1000),
        open,
        high,
        low,
        close,
        volume
      });
    }
    
    return data;
  }, [symbol]);

  useEffect(() => {
    if (data.length === 0) {
      setData(generateMockData() as any);
    }
  }, [data.length, generateMockData, setData]);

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
      return date.toLocaleString('ar-SA', { 
        year: 'numeric', 
        month: '2-digit', 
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

    const ma20 = calculateMA(closeData, 20);
    const ma50 = calculateMA(closeData, 50);
    const ma200 = calculateMA(closeData, 200);
    const ema12 = calculateEMA(closeData, 12);
    const ema26 = calculateEMA(closeData, 26);
    const macdLine = ema12.map((v, i) => v - ema26[i]);
    const signalLine = calculateEMA(macdLine, 9);
    const macdHistogram = macdLine.map((v, i) => v - signalLine[i]);

    const rsi = calculateRSI(closeData, 14);
    const upperBB = calculateBollingerBands(closeData, 20, 2).upper;
    const lowerBB = calculateBollingerBands(closeData, 20, 2).lower;

    const option: EChartsOption = {
      backgroundColor: 'transparent',
      animation: false,
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          crossStyle: {
            color: '#3B82F6'
          }
        },
        backgroundColor: 'rgba(30, 30, 30, 0.95)',
        borderColor: '#333',
        textStyle: {
          color: '#fff',
          fontSize: 12
        }
      },
      axisPointer: {
        link: [{ xAxisIndex: 'all' }],
        label: {
          backgroundColor: '#3B82F6'
        }
      },
      legend: {
        data: ['شموع', 'MA20', 'MA50', 'MA200', 'EMA12', 'EMA26', 'BB Upper', 'BB Lower'],
        show: false
      },
      grid: [
        { left: '60', right: '20', top: '10%', height: '50%' },
        { left: '60', right: '20', top: '68%', height: '15%' },
        { left: '60', right: '20', top: '85%', height: '10%' }
      ],
      xAxis: [
        {
          type: 'category',
          data: timeData,
          gridIndex: 0,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false },
          axisLabel: { show: false },
          splitLine: { show: false }
        },
        {
          type: 'category',
          data: timeData,
          gridIndex: 1,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false },
          axisLabel: { show: false },
          splitLine: { show: false }
        },
        {
          type: 'category',
          data: timeData,
          gridIndex: 2,
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false },
          axisLabel: { color: '#666', fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      yAxis: [
        {
          scale: true,
          gridIndex: 0,
          position: 'right',
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false },
          axisLabel: { color: '#888', fontSize: 10 },
          splitLine: { lineStyle: { color: '#222' } }
        },
        {
          scale: true,
          gridIndex: 1,
          position: 'right',
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false },
          axisLabel: { show: false },
          splitLine: { show: false }
        },
        {
          scale: true,
          gridIndex: 2,
          position: 'right',
          axisLine: { lineStyle: { color: '#333' } },
          axisTick: { show: false },
          axisLabel: { color: '#888', fontSize: 10 },
          splitLine: { lineStyle: { color: '#222' } }
        }
      ],
      dataZoom: [
        {
          type: 'inside',
          xAxisIndex: [0, 1, 2],
          start: 50,
          end: 100
        },
        {
          show: true,
          xAxisIndex: [0, 1, 2],
          type: 'slider',
          bottom: 0,
          height: 20,
          start: 50,
          end: 100,
          borderColor: '#333',
          fillerColor: 'rgba(59, 130, 246, 0.2)',
          handleStyle: { color: '#3B82F6' },
          textStyle: { color: '#666' }
        }
      ],
      series: [
        {
          name: 'شموع',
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
          name: 'MA20',
          type: 'line',
          data: ma20,
          xAxisIndex: 0,
          yAxisIndex: 0,
          smooth: true,
          showSymbol: false,
          lineStyle: { color: '#F59E0B', width: 1 }
        },
        {
          name: 'MA50',
          type: 'line',
          data: ma50,
          xAxisIndex: 0,
          yAxisIndex: 0,
          smooth: true,
          showSymbol: false,
          lineStyle: { color: '#3B82F6', width: 1 }
        },
        {
          name: 'MA200',
          type: 'line',
          data: ma200,
          xAxisIndex: 0,
          yAxisIndex: 0,
          smooth: true,
          showSymbol: false,
          lineStyle: { color: '#8B5CF6', width: 1 }
        },
        {
          name: 'BB Upper',
          type: 'line',
          data: upperBB,
          xAxisIndex: 0,
          yAxisIndex: 0,
          smooth: true,
          showSymbol: false,
          lineStyle: { color: 'rgba(255, 255, 255, 0.1)', width: 1 },
          areaStyle: { opacity: 0 }
        },
        {
          name: 'BB Lower',
          type: 'line',
          data: lowerBB,
          xAxisIndex: 0,
          yAxisIndex: 0,
          smooth: true,
          showSymbol: false,
          lineStyle: { color: 'rgba(255, 255, 255, 0.1)', width: 1 },
          areaStyle: {
            color: 'rgba(255, 255, 255, 0.05)'
          }
        },
        {
          name: 'حجم',
          type: 'bar',
          data: volumeData,
          xAxisIndex: 1,
          yAxisIndex: 1,
          barWidth: '60%'
        },
        {
          name: 'MACD',
          type: 'line',
          data: macdLine,
          xAxisIndex: 2,
          yAxisIndex: 2,
          showSymbol: false,
          lineStyle: { color: '#3B82F6', width: 1 }
        },
        {
          name: 'Signal',
          type: 'line',
          data: signalLine,
          xAxisIndex: 2,
          yAxisIndex: 2,
          showSymbol: false,
          lineStyle: { color: '#F59E0B', width: 1 }
        },
        {
          name: 'Histogram',
          type: 'bar',
          data: macdHistogram.map(v => ({
            value: v,
            itemStyle: {
              color: v >= 0 ? '#22C55E' : '#EF4444'
            }
          })),
          xAxisIndex: 2,
          yAxisIndex: 2,
          barWidth: '60%'
        }
      ]
    };

    if (positions.length > 0) {
      const markers = positions.map((pos, idx) => ({
        coord: [timeData[timeData.length - 1], pos.entryPrice],
        value: pos.entryPrice,
        itemStyle: {
          color: pos.side === 'LONG' ? '#22C55E' : '#EF4444'
        },
        symbol: pos.side === 'LONG' ? 'arrowUp' : 'arrowDown',
        symbolSize: 20,
        label: {
          show: true,
          position: pos.side === 'LONG' ? 'top' : 'bottom',
          formatter: `${pos.side} @ ${pos.entryPrice.toFixed(2)}`,
          color: '#fff',
          fontSize: 10
        }
      }));
      
      option.series = (option.series as any[]).map(s => {
        if (s.name === 'شموع') {
          return { ...s, markPoint: { data: markers } };
        }
        return s;
      });
    }

    chart.setOption(option, true);

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [data, positions]);

  return (
    <div ref={chartRef} style={{ width: '100%', height }} />
  );
}

function calculateMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null);
    } else {
      const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
      result.push(sum / period);
    }
  }
  return result;
}

function calculateEMA(data: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const result = [data[0]];
  for (let i = 1; i < data.length; i++) {
    result.push(data[i] * k + result[i - 1] * (1 - k));
  }
  return result;
}

function calculateRSI(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period) {
      result.push(null);
    } else {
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
  }
  return result;
}

function calculateBollingerBands(data: number[], period: number, stdDev: number) {
  const ma = calculateMA(data, period);
  const upper: (number | null)[] = [];
  const lower: (number | null)[] = [];
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1 || ma[i] === null) {
      upper.push(null);
      lower.push(null);
    } else {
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