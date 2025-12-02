
import React from 'react';
import { TickerInfo, Language } from '../types';

interface QuoteListProps {
  tickers: TickerInfo[];
  onSelectTicker: (ticker: TickerInfo) => void;
  lang: Language;
  categoryTitle: string;
}

const QuoteList: React.FC<QuoteListProps> = ({ tickers, onSelectTicker, lang, categoryTitle }) => {
  const t = {
    symbol: lang === 'zh' ? '代码' : 'Symbol',
    name: lang === 'zh' ? '名称' : 'Name',
    price: lang === 'zh' ? '最新价' : 'Price',
    change: lang === 'zh' ? '涨跌幅' : 'Chg%',
    volume: lang === 'zh' ? '成交量' : 'Vol',
    action: lang === 'zh' ? '操作' : 'Action',
    analyze: lang === 'zh' ? '分析' : 'Analyze',
    select: lang === 'zh' ? '查看合约' : 'View Contracts',
    empty: lang === 'zh' ? '该分类暂无数据' : 'No data in this category',
    dominant: lang === 'zh' ? '主力' : 'Main',
  };

  // Mock realtime data generation for the list view
  const getMockPrice = (ticker: TickerInfo) => {
    // Generate deterministic pseudo-random price based on code char codes
    const base = ticker.code.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const price = (base % 1000) / 10 + 10;
    const change = ((base % 200) - 100) / 100 * 5; // -5% to +5%
    
    // Boost volume for "Main" contracts
    let vol = base * 100;
    if (ticker.isMain) vol *= 5;

    return {
        price: price.toFixed(2),
        change: change,
        volume: vol.toLocaleString()
    };
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      <div className="p-6 border-b border-gray-800 bg-gray-900">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
            {categoryTitle}
        </h2>
      </div>
      
      <div className="flex-1 overflow-auto p-6">
        {tickers.length === 0 ? (
            <div className="text-gray-500 text-center py-20">{t.empty}</div>
        ) : (
            <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-xl">
                <table className="w-full text-sm">
                    <thead className="bg-gray-950 text-gray-400 text-xs uppercase font-semibold">
                        <tr>
                            <th className="py-4 px-6 text-left">{t.symbol}</th>
                            <th className="py-4 px-6 text-left">{t.name}</th>
                            <th className="py-4 px-6 text-right">{t.price}</th>
                            <th className="py-4 px-6 text-right">{t.change}</th>
                            <th className="py-4 px-6 text-right">{t.volume}</th>
                            <th className="py-4 px-6 text-center">{t.action}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {tickers.map((ticker) => {
                            const data = getMockPrice(ticker);
                            const isUp = data.change >= 0;
                            
                            return (
                                <tr key={ticker.code} className="hover:bg-gray-800 transition-colors group cursor-pointer" onClick={() => onSelectTicker(ticker)}>
                                    <td className="py-4 px-6 font-mono text-blue-400 flex items-center gap-2">
                                        {ticker.code}
                                        {ticker.isMain && (
                                            <span className="bg-orange-900/40 text-orange-400 border border-orange-800 text-[10px] px-1 rounded ml-1">
                                                {t.dominant}
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-4 px-6 text-gray-200 font-medium">
                                        {lang === 'zh' ? ticker.nameZh : ticker.nameEn}
                                    </td>
                                    <td className={`py-4 px-6 text-right font-mono font-bold ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                                        {data.price}
                                    </td>
                                    <td className={`py-4 px-6 text-right font-mono ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                                        {data.change > 0 ? '+' : ''}{data.change.toFixed(2)}%
                                    </td>
                                    <td className="py-4 px-6 text-right text-gray-400 font-mono">
                                        {data.volume}
                                    </td>
                                    <td className="py-4 px-6 text-center">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onSelectTicker(ticker);
                                            }}
                                            className={`px-3 py-1 text-xs rounded transition-colors ${
                                                ticker.isGeneric 
                                                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' 
                                                    : 'bg-blue-600 hover:bg-blue-500 text-white'
                                            }`}
                                        >
                                            {ticker.isGeneric ? t.select : t.analyze}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        )}
      </div>
    </div>
  );
};

export default QuoteList;
