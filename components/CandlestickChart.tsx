
import React from 'react';
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Line,
  Legend
} from 'recharts';
import { OHLCData, Language } from '../types';

interface CandlestickChartProps {
  data: OHLCData[];
  lang: Language;
}

const CandlestickChart: React.FC<CandlestickChartProps> = ({ data, lang }) => {
  const t = {
    open: lang === 'zh' ? '开盘' : 'Open',
    high: lang === 'zh' ? '最高' : 'High',
    low: lang === 'zh' ? '最低' : 'Low',
    close: lang === 'zh' ? '收盘' : 'Close',
    vol: lang === 'zh' ? '成交量' : 'Vol',
    ma5: 'MA5',
    ma10: 'MA10',
    ma20: 'MA20'
  };

  const formattedData = data.map(item => ({
    ...item,
    // Calculate color for volume bars
    color: item.close >= item.open ? '#10b981' : '#ef4444',
    // For tooltip convenience
    change: ((item.close - item.open) / item.open * 100).toFixed(2)
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Find the payload item that contains the OHLC data (usually from the bar or line)
      const d = payload[0].payload;
      return (
        <div className="bg-gray-800 border border-gray-700 p-3 rounded shadow-lg text-sm z-50">
          <p className="text-gray-400 mb-1 font-mono">{label}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-2">
            <span className="text-gray-500">{t.open}:</span>
            <span className="text-gray-200 font-mono">{d.open}</span>
            <span className="text-gray-500">{t.high}:</span>
            <span className="text-gray-200 font-mono">{d.high}</span>
            <span className="text-gray-500">{t.low}:</span>
            <span className="text-gray-200 font-mono">{d.low}</span>
            <span className="text-gray-500">{t.close}:</span>
            <span className={`font-mono font-bold ${d.close >= d.open ? 'text-green-500' : 'text-red-500'}`}>
              {d.close}
            </span>
            <span className="text-gray-500">{t.vol}:</span>
            <span className="text-gray-200 font-mono">{d.volume.toLocaleString()}</span>
          </div>
          <div className="border-t border-gray-700 pt-2 flex gap-3 text-xs font-mono">
             <span className="text-yellow-400">MA5: {d.ma5?.toFixed(2) || '-'}</span>
             <span className="text-cyan-400">MA10: {d.ma10?.toFixed(2) || '-'}</span>
             <span className="text-purple-400">MA20: {d.ma20?.toFixed(2) || '-'}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full bg-gray-900 rounded-lg p-2 flex flex-col">
       {/* Legend for MAs */}
       <div className="flex gap-4 px-2 mb-1 text-xs font-mono">
            <div className="flex items-center gap-1">
                <div className="w-2 h-0.5 bg-yellow-400"></div>
                <span className="text-gray-400">MA5</span>
                <span className="text-yellow-400">{formattedData[formattedData.length-1]?.ma5?.toFixed(2)}</span>
            </div>
             <div className="flex items-center gap-1">
                <div className="w-2 h-0.5 bg-cyan-400"></div>
                <span className="text-gray-400">MA10</span>
                <span className="text-cyan-400">{formattedData[formattedData.length-1]?.ma10?.toFixed(2)}</span>
            </div>
             <div className="flex items-center gap-1">
                <div className="w-2 h-0.5 bg-purple-400"></div>
                <span className="text-gray-400">MA20</span>
                <span className="text-purple-400">{formattedData[formattedData.length-1]?.ma20?.toFixed(2)}</span>
            </div>
       </div>

      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={formattedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          <XAxis 
            dataKey="date" 
            tick={{ fill: '#9ca3af', fontSize: 10 }} 
            axisLine={{ stroke: '#4b5563' }}
            tickLine={false}
            minTickGap={30}
            height={20}
          />
          <YAxis 
            yAxisId="price"
            domain={['auto', 'auto']} 
            orientation="right"
            tick={{ fill: '#9ca3af', fontSize: 10 }} 
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => val.toFixed(2)}
            width={40}
          />
           <YAxis 
            yAxisId="volume"
            orientation="left"
            tick={false}
            axisLine={false}
            width={0}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#6b7280', strokeWidth: 1, strokeDasharray: '4 4' }} isAnimationActive={false} />
          
          {/* Volume Bars */}
          <Bar dataKey="volume" yAxisId="volume" opacity={0.3}>
            {formattedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>

          {/* Price Line (Hidden, used for tracking) or use Candles if Recharts supported native candles easily. 
              Here we use Line for Close Price as a simple approximation in ComposedChart or custom shapes.
              For simplicity in this robust demo, we keep the line but rely on the custom tooltip for OHLC details. 
          */}
          <Line 
            yAxisId="price"
            type="monotone" 
            dataKey="close" 
            stroke="#6366f1" 
            strokeWidth={1.5} 
            dot={false} 
            activeDot={{ r: 4, fill: '#fff' }}
          />

           {/* Moving Averages */}
           <Line yAxisId="price" type="monotone" dataKey="ma5" stroke="#facc15" strokeWidth={1} dot={false} isAnimationActive={false} />
           <Line yAxisId="price" type="monotone" dataKey="ma10" stroke="#22d3ee" strokeWidth={1} dot={false} isAnimationActive={false} />
           <Line yAxisId="price" type="monotone" dataKey="ma20" stroke="#c084fc" strokeWidth={1} dot={false} isAnimationActive={false} />

        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CandlestickChart;
