
import React from 'react';
import { NewsItem, Language } from '../types';

interface NewsPanelProps {
  news: NewsItem[];
  lang: Language;
}

const NewsPanel: React.FC<NewsPanelProps> = ({ news, lang }) => {
  const t = {
    title: lang === 'zh' ? '新闻 / 公告' : 'News / F10',
    noNews: lang === 'zh' ? '暂无最新消息' : 'No recent news',
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
        <svg className="w-4 h-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
        <h3 className="font-semibold text-gray-200 text-sm">{t.title}</h3>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar">
        {news.length === 0 ? (
            <p className="text-gray-500 text-xs text-center mt-10">{t.noNews}</p>
        ) : (
            news.map(item => (
                <div key={item.id} className="group cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                        <span className={`text-xs px-1.5 py-0.5 rounded border ${
                            item.sentiment === 'positive' ? 'border-red-900 text-red-400 bg-red-900/10' :
                            item.sentiment === 'negative' ? 'border-green-900 text-green-400 bg-green-900/10' :
                            'border-gray-700 text-gray-400 bg-gray-800'
                        }`}>
                            {item.source}
                        </span>
                        <span className="text-xs text-gray-600 font-mono">{item.time}</span>
                    </div>
                    <p className="text-sm text-gray-300 group-hover:text-blue-400 transition-colors line-clamp-2">
                        {item.title}
                    </p>
                    <div className="h-px bg-gray-800/50 mt-3 group-last:hidden"></div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};

export default NewsPanel;
