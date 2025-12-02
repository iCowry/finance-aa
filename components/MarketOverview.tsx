
import React from 'react';
import { MarketSnapshot, Language } from '../types';

interface MarketOverviewProps {
  data: MarketSnapshot | null;
  loading: boolean;
  lang: Language;
  onSectorClick: (category: string) => void;
}

const MarketOverview: React.FC<MarketOverviewProps> = ({ data, loading, lang, onSectorClick }) => {
  const t = {
    overview: lang === 'zh' ? '市场总览' : 'Market Overview',
    sectors: lang === 'zh' ? '板块表现' : 'Sector Performance',
    limitUp: lang === 'zh' ? '涨停榜 / 领涨' : 'Top Gainers / Limit Up',
    limitDown: lang === 'zh' ? '跌停榜 / 领跌' : 'Top Losers / Limit Down',
    marketBreadth: lang === 'zh' ? '市场广度' : 'Market Breadth',
    up: lang === 'zh' ? '涨' : 'Up',
    down: lang === 'zh' ? '跌' : 'Down',
    flat: lang === 'zh' ? '平' : 'Flat',
    volume: lang === 'zh' ? '成交额' : 'Volume',
    price: lang === 'zh' ? '现价' : 'Price',
    change: lang === 'zh' ? '涨跌幅' : 'Change',
    netFlow: lang === 'zh' ? '主力净流入' : 'Net Flow',
  };

  if (loading || !data) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
            <p className="text-gray-500 text-sm animate-pulse">Loading market data...</p>
        </div>
      </div>
    );
  }

  // Calculate market breadth percentage for visual bar
  const total = data.upCount + data.downCount + data.flatCount;
  const upPercent = (data.upCount / total) * 100;
  const downPercent = (data.downCount / total) * 100;
  const flatPercent = (data.flatCount / total) * 100;

  return (
    <div className="h-full overflow-y-auto p-2 lg:p-6 space-y-6">
      {/* Market Breadth Section */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-200">{t.marketBreadth}</h3>
            <span className="text-sm text-gray-500">{t.volume}: <span className="text-gray-300 font-mono">{data.totalVolume}</span></span>
        </div>
        
        {/* Counts */}
        <div className="flex justify-between text-sm mb-2 font-medium">
            <span className="text-red-500">{t.up}: {data.upCount}</span>
            <span className="text-gray-400">{t.flat}: {data.flatCount}</span>
            <span className="text-green-500">{t.down}: {data.downCount}</span>
        </div>

        {/* Visual Bar */}
        <div className="h-4 w-full rounded-full overflow-hidden flex">
            <div className="h-full bg-red-500/80" style={{ width: `${upPercent}%` }}></div>
            <div className="h-full bg-gray-600/50" style={{ width: `${flatPercent}%` }}></div>
            <div className="h-full bg-green-500/80" style={{ width: `${downPercent}%` }}></div>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center w-full">
            (Visual: <span className="text-red-500">Red = Up</span>, <span className="text-green-500">Green = Down</span> in A-share context)
        </p>
      </div>

      {/* Sector Grid */}
      <div>
        <h3 className="font-semibold text-gray-200 mb-4 px-1">{t.sectors}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.sectors.map(sector => (
                <div 
                    key={sector.id} 
                    onClick={() => sector.category && onSectorClick(sector.category)}
                    className="bg-gray-900 border border-gray-800 p-4 rounded-lg hover:bg-gray-800 hover:border-blue-500/30 transition-all cursor-pointer group active:scale-[0.98]"
                >
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-sm text-gray-300 font-medium group-hover:text-blue-400 transition-colors">
                            {lang === 'zh' ? sector.nameZh : sector.nameEn}
                        </span>
                        <span className={`text-sm font-bold font-mono ${sector.change >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                            {sector.change > 0 ? '+' : ''}{sector.change}%
                        </span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                        <span>{t.netFlow}</span>
                        <span className={sector.flow > 0 ? 'text-red-500/70' : 'text-green-500/70'}>
                             {sector.flow > 0 ? '+' : ''}{sector.flow}M
                        </span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Limit Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
        {/* Gainers */}
        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
            <div className="p-4 border-b border-gray-800 bg-gray-900/50">
                <h3 className="font-semibold text-red-400">{t.limitUp}</h3>
            </div>
            <table className="w-full text-sm">
                <thead className="bg-gray-950 text-gray-500 text-xs uppercase">
                    <tr>
                        <th className="py-3 px-4 text-left">Code</th>
                        <th className="py-3 px-4 text-left">Name</th>
                        <th className="py-3 px-4 text-right">{t.price}</th>
                        <th className="py-3 px-4 text-right">{t.change}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                    {data.limitUp.map(stock => (
                        <tr key={stock.code} className="hover:bg-gray-800/50">
                            <td className="py-3 px-4 text-gray-500 font-mono text-xs">{stock.code}</td>
                            <td className="py-3 px-4 text-gray-200">{lang === 'zh' ? stock.nameZh : stock.nameEn}</td>
                            <td className="py-3 px-4 text-right font-mono text-gray-300">{stock.price.toFixed(2)}</td>
                            <td className="py-3 px-4 text-right font-mono text-red-400 font-bold">+{stock.change.toFixed(2)}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* Losers */}
        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
             <div className="p-4 border-b border-gray-800 bg-gray-900/50">
                <h3 className="font-semibold text-green-400">{t.limitDown}</h3>
            </div>
            <table className="w-full text-sm">
                <thead className="bg-gray-950 text-gray-500 text-xs uppercase">
                    <tr>
                        <th className="py-3 px-4 text-left">Code</th>
                        <th className="py-3 px-4 text-left">Name</th>
                        <th className="py-3 px-4 text-right">{t.price}</th>
                        <th className="py-3 px-4 text-right">{t.change}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                    {data.limitDown.map(stock => (
                        <tr key={stock.code} className="hover:bg-gray-800/50">
                            <td className="py-3 px-4 text-gray-500 font-mono text-xs">{stock.code}</td>
                            <td className="py-3 px-4 text-gray-200">{lang === 'zh' ? stock.nameZh : stock.nameEn}</td>
                            <td className="py-3 px-4 text-right font-mono text-gray-300">{stock.price.toFixed(2)}</td>
                            <td className="py-3 px-4 text-right font-mono text-green-400 font-bold">{stock.change.toFixed(2)}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default MarketOverview;
