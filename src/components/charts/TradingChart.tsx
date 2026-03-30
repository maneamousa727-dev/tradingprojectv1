'use client';

import { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi, CandlestickData as LTCandlestickData, HistogramData } from 'lightweight-charts';
import { CandlestickData, Trade } from '@/types/trading';
import { useChartStore } from '@/stores/chartStore';
import { useTradingStore } from '@/stores/tradingStore';

interface TradingChartProps {
  onTradeClick?: (trade: Trade) => void;
}

export function TradingChart({ onTradeClick }: TradingChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const initializedRef = useRef(false);

  const { data, setData, symbol, timeframe, indicators, drawings, addIndicator, removeIndicator } = useChartStore();
  const { positions } = useTradingStore();

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#0D0D0D' },
        textColor: '#A3A3A3',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      },
      grid: {
        vertLines: { color: '#1A1A1A' },
        horzLines: { color: '#1A1A1A' },
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: '#3B82F6',
          width: 1,
          style: 2,
          labelBackgroundColor: '#3B82F6',
        },
        horzLine: {
          color: '#3B82F6',
          width: 1,
          style: 2,
          labelBackgroundColor: '#3B82F6',
        },
      },
      rightPriceScale: {
        borderColor: '#333333',
        scaleMargins: {
          top: 0.1,
          bottom: 0.2,
        },
      },
      timeScale: {
        borderColor: '#333333',
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true,
        vertTouchDrag: false,
      },
      handleScale: {
        axisPressedMouseMove: true,
        mouseWheel: true,
        pinch: true,
      },
    });

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#22C55E',
      downColor: '#EF4444',
      borderUpColor: '#22C55E',
      borderDownColor: '#EF4444',
      wickUpColor: '#22C55E',
      wickDownColor: '#EF4444',
    });

    const volumeSeries = chart.addHistogramSeries({
      color: '#3B82F6',
      priceFormat: {
        type: 'volume',
      },
      priceScaleId: '',
    });

    volumeSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.85,
        bottom: 0,
      },
    });

    chartRef.current = chart;
    candlestickSeriesRef.current = candlestickSeries;
    volumeSeriesRef.current = volumeSeries;
    initializedRef.current = true;

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ 
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight 
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (!initializedRef.current || data.length === 0) return;

    const chartData: LTCandlestickData[] = data.map(d => ({
      time: d.time as any,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    const volumeData: HistogramData[] = data.map(d => ({
      time: d.time as any,
      value: d.volume || 0,
      color: d.close >= d.open ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)',
    }));

    candlestickSeriesRef.current?.setData(chartData);
    volumeSeriesRef.current?.setData(volumeData);

    if (data.length > 0) {
      chartRef.current?.timeScale().fitContent();
    }
  }, [data]);

  useEffect(() => {
    if (!initializedRef.current || positions.length === 0) return;

    const markers = positions.map((pos, index) => ({
      time: (Date.now() / 1000) as any,
      position: pos.side === 'LONG' ? 'aboveBar' : 'belowBar' as 'aboveBar' | 'belowBar',
      color: pos.unrealizedPnl >= 0 ? '#22C55E' : '#EF4444',
      shape: pos.side === 'LONG' ? 'arrowUp' : 'arrowDown' as 'arrowUp' | 'arrowDown',
      text: `${pos.side} @ ${pos.entryPrice.toFixed(2)}`,
      size: 1,
    }));

    candlestickSeriesRef.current?.setMarkers(markers);
  }, [positions]);

  return (
    <div className="w-full h-full relative">
      <div ref={chartContainerRef} className="w-full h-full" />
      
      {data.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-gray-400">جاري تحميل البيانات...</div>
        </div>
      )}
    </div>
  );
}