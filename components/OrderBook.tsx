
import React from 'react';
import { OrderBookData, Language } from '../types';

interface OrderBookProps {
  data: OrderBookData;
  lang: Language;
}

const OrderBook: React.FC<OrderBookProps> = ({ data, lang }) => {
  const t = {
    ask: lang === 'zh' ? '卖' : 'Ask',
    bid: lang === 'zh' ? '买' : 'Bid',
    price: lang === 'zh' ? '价格' : 'Price',
    vol: lang === 'zh' ? '量' : 'Vol',
    fiveLvl: lang === 'zh' ? '五档盘口' : 'Order Book (L5)'
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden flex flex-col h-full shadow-lg">
      <div className="p-3 border-b border-gray-800 bg-gray-950/50 flex justify-between items-center">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t.fiveLvl}</h3>
      </div>
      
      <div className="flex-1 flex flex-col text-xs font-mono">
        {/* Asks (Sell Orders) - Red */}
        <div className="flex-1 flex flex-col justify-end pb-1 border-b border-gray-800/50">
           {data.asks.map((item, i) => (
             <div key={`ask-${i}`} className="flex items-center justify-between px-3 py-0.5 hover:bg-gray-800 relative group cursor-pointer">
                {/* Background Volume Bar */}
                <div className="absolute right-0 top-0 bottom-0 bg-red-900/20 transition-all" style={{ width: `${item.percent}%` }}></div>
                
                <span className="text-gray-500 z-10 w-8">{t.ask}{5-i}</span>
                <span className="text-red-400 z-10 font-bold">{item.price.toFixed(2)}</span>
                <span className="text-gray-300 z-10">{item.volume}</span>
             </div>
           ))}
        </div>

        {/* Current Price Separator */}
        <div className="h-0.5 bg-gray-800 w-full"></div>

        {/* Bids (Buy Orders) - Green */}
        <div className="flex-1 flex flex-col pt-1">
           {data.bids.map((item, i) => (
             <div key={`bid-${i}`} className="flex items-center justify-between px-3 py-0.5 hover:bg-gray-800 relative group cursor-pointer">
                {/* Background Volume Bar */}
                <div className="absolute right-0 top-0 bottom-0 bg-green-900/20 transition-all" style={{ width: `${item.percent}%` }}></div>

                <span className="text-gray-500 z-10 w-8">{t.bid}{i+1}</span>
                <span className="text-green-400 z-10 font-bold">{item.price.toFixed(2)}</span>
                <span className="text-gray-300 z-10">{item.volume}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default OrderBook;
