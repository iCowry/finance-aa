
import React, { useState } from 'react';
import { Language, ViewMode, AssetType, MarketCategory } from '../types';

interface SidebarProps {
  lang: Language;
  currentView: ViewMode;
  selectedCategory: string | null;
  selectedTicker: string | null;
  onNavigate: (view: ViewMode, category?: string) => void;
  onOpenSettings: () => void;
}

type MenuItem = {
  id: string;
  labelEn: string;
  labelZh: string;
  type?: 'header' | 'item';
  icon?: React.ReactNode;
  category?: string;
  children?: MenuItem[];
};

const Sidebar: React.FC<SidebarProps> = ({ 
  lang,
  currentView,
  selectedCategory,
  selectedTicker,
  onNavigate,
  onOpenSettings
}) => {
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    'stocks': true,
    'futures': true
  });

  const toggleMenu = (id: string) => {
    setExpandedMenus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const menuStructure: MenuItem[] = [
    {
      id: 'dashboard',
      labelEn: 'Dashboard',
      labelZh: '市场总览',
      type: 'item',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      )
    },
    {
      id: 'stocks',
      labelEn: 'A-Shares',
      labelZh: 'A股市场',
      type: 'header',
      children: [
        { id: 'stock-index', labelEn: 'Market Indices', labelZh: '大盘指数', category: 'index' },
        { id: 'stock-sector-semi', labelEn: 'Semiconductor', labelZh: '半导体/芯片', category: 'sector:Semi' },
        { id: 'stock-sector-auto', labelEn: 'EV & Auto', labelZh: '新能源车', category: 'sector:Auto' },
        { id: 'stock-sector-liquor', labelEn: 'Consumption', labelZh: '大消费/白酒', category: 'sector:Liquor' },
        { id: 'stock-sector-pharma', labelEn: 'Healthcare', labelZh: '医药医疗', category: 'sector:Pharma' },
        { id: 'stock-sector-finance', labelEn: 'Finance', labelZh: '金融地产', category: 'sector:Finance' },
        { id: 'stock-sector-cyclical', labelEn: 'Cyclicals', labelZh: '周期资源', category: 'sector:Cyclical' },
      ]
    },
    {
      id: 'futures',
      labelEn: 'Futures Market',
      labelZh: '期货市场',
      type: 'header',
      children: [
        { id: 'fut-financial', labelEn: 'Financial Futures', labelZh: '金融期货', category: 'financial' },
        { id: 'fut-precious', labelEn: 'Precious Metals', labelZh: '贵金属', category: 'metal:Precious' },
        { id: 'fut-base', labelEn: 'Base Metals', labelZh: '有色金属', category: 'metal:Base' },
        { id: 'fut-black', labelEn: 'Ferrous Metals', labelZh: '黑色系', category: 'metal:Black' },
        { id: 'fut-energy', labelEn: 'Energy', labelZh: '能源', category: 'energy:Energy' },
        { id: 'fut-chem', labelEn: 'Chemicals', labelZh: '化工', category: 'energy:Chemicals' },
        { id: 'fut-grains', labelEn: 'Grains', labelZh: '谷物', category: 'agri:Grains' },
        { id: 'fut-oils', labelEn: 'Oils', labelZh: '油脂', category: 'agri:Oils' },
        { id: 'fut-softs', labelEn: 'Softs', labelZh: '软商品', category: 'agri:Softs' },
      ]
    }
  ];

  return (
    <div className="w-64 bg-gray-950 border-r border-gray-800 flex flex-col h-full shrink-0 select-none">
      <div className="p-4 border-b border-gray-800 bg-gray-900/50">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
          {lang === 'zh' ? '量化流' : 'QuantFlow'}
        </h1>
        <p className="text-xs text-gray-500 mt-1">{lang === 'zh' ? 'A股 / 期货 分析终端' : 'Professional Terminal'}</p>
      </div>

      <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
        {menuStructure.map(item => {
          if (item.id === 'dashboard') {
            return (
              <button
                key={item.id}
                onClick={() => onNavigate('overview')}
                className={`w-full text-left px-4 py-3 mb-2 flex items-center gap-3 transition-colors ${
                  currentView === 'overview'
                    ? 'bg-blue-900/20 text-blue-400 border-r-2 border-blue-400'
                    : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
                }`}
              >
                {item.icon}
                <span className="font-medium text-sm">{lang === 'zh' ? item.labelZh : item.labelEn}</span>
              </button>
            );
          }

          if (item.type === 'header') {
            const isExpanded = expandedMenus[item.id];
            return (
              <div key={item.id} className="mb-2">
                <button
                  onClick={() => toggleMenu(item.id)}
                  className="w-full text-left px-4 py-2 flex items-center justify-between text-gray-500 hover:text-gray-300 transition-colors group"
                >
                  <span className="text-xs font-bold uppercase tracking-wider group-hover:text-blue-400/80">
                    {lang === 'zh' ? item.labelZh : item.labelEn}
                  </span>
                  <svg 
                    className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {isExpanded && (
                  <div className="mt-1 space-y-0.5">
                    {item.children?.map(child => {
                      // Logic to check if active
                      const isActive = (currentView === 'list' || currentView === 'analysis') && 
                                     (selectedCategory === child.category);
                      
                      return (
                        <button
                          key={child.id}
                          onClick={() => onNavigate('list', child.category)}
                          className={`w-full text-left pl-8 pr-4 py-2 text-sm transition-colors flex items-center justify-between ${
                            isActive 
                              ? 'bg-gray-800 text-white font-medium' 
                              : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-300'
                          }`}
                        >
                           {lang === 'zh' ? child.labelZh : child.labelEn}
                           {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }
          return null;
        })}
      </div>

      <div className="p-4 border-t border-gray-800 bg-gray-900/30">
        <button 
            onClick={onOpenSettings}
            className="w-full flex items-center gap-2 text-gray-400 hover:text-white transition-colors py-2 mb-2"
        >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-xs font-medium">{lang === 'zh' ? '数据源 / 导入' : 'Data Source / Import'}</span>
        </button>
        <div className="text-xs text-gray-600 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-green-900 border border-green-500"></span>
           v1.3.1 (Sim)
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
