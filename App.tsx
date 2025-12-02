
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import CandlestickChart from './components/CandlestickChart';
import MarketOverview from './components/MarketOverview';
import QuoteList from './components/QuoteList';
import SettingsModal from './components/SettingsModal';
import OrderBook from './components/OrderBook';
import NewsPanel from './components/NewsPanel';
import { TickerInfo, OHLCData, AnalysisResult, Language, ViewMode, MarketSnapshot, AppSettings, OrderBookData, NewsItem } from './types';
import { generateMockMarketData, analyzeMarketTrend, getMarketSnapshot, generateOrderBook, generateNews } from './services/geminiService';
import { ALL_TICKERS } from './constants';

const TRANSLATIONS = {
  en: {
    priceAction: "Price Action",
    latestClose: "Latest Close",
    volume24h: "Volume (24h)",
    volatility: "Volatility",
    aiInsight: "AI Analyst Insight",
    sentiment: "Market Sentiment",
    trendAnalysis: "Trend Analysis",
    support: "Support",
    resistance: "Resistance",
    proTip: "Pro Tip",
    proTipContent: "QuantFlow integrates with Postgres to store tick data. Real-time ingestion is handled via Python/AkShare backend workers.",
    loading: "Analyzing market structure...",
    selectTicker: "Select a ticker to generate analysis.",
    dataSource: "Data Source: AkShare",
    dataSourceSim: "Data Source: Sim",
    volLow: "Low",
    sentimentBullish: "Bullish",
    sentimentBearish: "Bearish",
    sentimentNeutral: "Neutral",
    refresh: "Refresh Data",
    overview: "Market Overview",
    backToList: "Back to List",
    backToCat: "Back to Categories",
    tradingDesk: "Trading Desk",
    news: "News & F10",
    analysis: "AI Analysis"
  },
  zh: {
    priceAction: "价格走势 (日线)",
    latestClose: "最新收盘价",
    volume24h: "成交量 (24h)",
    volatility: "波动率",
    aiInsight: "AI 智能分析",
    sentiment: "市场情绪",
    trendAnalysis: "趋势分析",
    support: "支撑位",
    resistance: "阻力位",
    proTip: "专业提示",
    proTipContent: "QuantFlow 集成 Postgres 存储 Tick 数据。实时数据通过 Python/AkShare 后端 Worker 处理。",
    loading: "正在分析市场结构...",
    selectTicker: "请选择标的以生成分析。",
    dataSource: "数据源: AkShare",
    dataSourceSim: "数据源: 模拟",
    volLow: "低",
    sentimentBullish: "看多",
    sentimentBearish: "看空",
    sentimentNeutral: "中性",
    refresh: "刷新数据",
    overview: "市场总览",
    backToList: "返回列表",
    backToCat: "返回品种列表",
    tradingDesk: "操盘面板",
    news: "资讯 F10",
    analysis: "AI 分析"
  }
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('overview');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // New State for Futures Drill-down
  const [activeGenericFuture, setActiveGenericFuture] = useState<TickerInfo | null>(null);
  const [generatedContracts, setGeneratedContracts] = useState<TickerInfo[]>([]);

  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);
  
  // Data States
  const [marketData, setMarketData] = useState<OHLCData[]>([]);
  const [orderBook, setOrderBook] = useState<OrderBookData | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [overviewData, setOverviewData] = useState<MarketSnapshot | null>(null);
  
  // UI States
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingAnalysis, setLoadingAnalysis] = useState<boolean>(false);
  const [loadingOverview, setLoadingOverview] = useState<boolean>(false);
  const [lang, setLang] = useState<Language>('zh'); 
  const [analysisTab, setAnalysisTab] = useState<'ai' | 'news'>('ai');

  // Settings State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [appSettings, setAppSettings] = useState<AppSettings>({
    apiUrl: 'http://localhost:8000/api',
    apiKey: '',
    useCustomSource: false
  });

  const currentTickerInfo = generatedContracts.find(t => t.code === selectedTicker) || ALL_TICKERS.find(t => t.code === selectedTicker);
  const t = TRANSLATIONS[lang];

  // Helper to generate contracts from a generic variety (e.g., 'RB' -> 'RB2501'...)
  const generateContractsForVariety = (generic: TickerInfo): TickerInfo[] => {
    const contracts: TickerInfo[] = [];
    const today = new Date();
    // Generate next 12 months
    for (let i = 0; i < 12; i++) {
        const d = new Date(today.getFullYear(), today.getMonth() + i, 1);
        const yearShort = d.getFullYear().toString().slice(2);
        const monthStr = (d.getMonth() + 1).toString().padStart(2, '0');
        const contractCode = `${generic.code.toUpperCase()}${yearShort}${monthStr}`;
        
        // Simple logic for Main Contract
        const m = d.getMonth() + 1;
        const isMainCandidate = [1, 5, 9].includes(m);
        const isMain = isMainCandidate && i < 6; // Main usually within next 6 months

        contracts.push({
            ...generic,
            code: contractCode,
            nameEn: `${generic.nameEn} ${yearShort}${monthStr}`,
            nameZh: `${generic.nameZh} ${yearShort}${monthStr}`,
            isGeneric: false,
            isMain: isMain
        });
    }

    // Force one Main if none selected
    if (!contracts.some(c => c.isMain)) {
        contracts[0].isMain = true;
    }

    return contracts;
  };

  const getTickersByCategory = (catString: string | null) => {
    if (!catString) return [];
    if (catString.includes(':')) {
        const [type, subType] = catString.split(':');
        return ALL_TICKERS.filter(t => t.category === type && t.sector === subType);
    } else {
        return ALL_TICKERS.filter(t => t.category === catString);
    }
  };

  const displayedTickers = activeGenericFuture 
    ? generatedContracts 
    : getTickersByCategory(selectedCategory);

  const fetchAnalysisData = useCallback(async (ticker: string, currentLang: Language) => {
    setLoading(true);
    setLoadingAnalysis(true);
    setAnalysis(null);
    setOrderBook(null);
    setNews([]);

    try {
      const data = await generateMockMarketData(ticker);
      setMarketData(data);
      
      // Generate instantaneous order book based on last price
      if (data.length > 0) {
          setOrderBook(generateOrderBook(data[data.length - 1].close));
      }
      setNews(generateNews(currentLang));

      setLoading(false); // Market data ready

      const result = await analyzeMarketTrend(ticker, data, currentLang);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setLoadingAnalysis(false);
    }
  }, []);

  const fetchOverviewData = useCallback(async () => {
    setLoadingOverview(true);
    try {
      const data = await getMarketSnapshot();
      setOverviewData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOverview(false);
    }
  }, []);

  useEffect(() => {
    if (currentView === 'analysis' && selectedTicker) {
      fetchAnalysisData(selectedTicker, lang);
    } else if (currentView === 'overview') {
      fetchOverviewData();
    }
  }, [currentView, selectedTicker, fetchAnalysisData, fetchOverviewData, lang]);

  const handleNavigate = (view: ViewMode, category?: string) => {
    setCurrentView(view);
    if (category) {
        setSelectedCategory(category);
        setSelectedTicker(null); 
        setActiveGenericFuture(null); // Reset variety level when changing category
    }
  };

  const handleSelectTicker = (ticker: TickerInfo) => {
    if (ticker.isGeneric) {
        // Drill down to contracts
        const contracts = generateContractsForVariety(ticker);
        setGeneratedContracts(contracts);
        setActiveGenericFuture(ticker);
    } else {
        // Select specific contract/stock
        setSelectedTicker(ticker.code);
        setCurrentView('analysis');
    }
  };

  const handleBackToList = () => {
      setCurrentView('list');
  };

  const handleBackToVarieties = () => {
      setActiveGenericFuture(null);
      setGeneratedContracts([]);
  }

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  const handleRefresh = () => {
      if (currentView === 'analysis' && selectedTicker) {
          fetchAnalysisData(selectedTicker, lang);
      } else if (currentView === 'overview') {
          fetchOverviewData();
      }
  };

  const getSentimentLabel = (s: 'Bullish' | 'Bearish' | 'Neutral') => {
    if (s === 'Bullish') return t.sentimentBullish;
    if (s === 'Bearish') return t.sentimentBearish;
    return t.sentimentNeutral;
  };

  const getCategoryTitle = () => {
      if (activeGenericFuture) {
          return lang === 'zh' ? `${activeGenericFuture.nameZh} 合约列表` : `${activeGenericFuture.nameEn} Contracts`;
      }
      if (!selectedCategory) return '';
      if (selectedCategory.includes(':')) return selectedCategory.split(':')[1];
      return selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);
  };

  return (
    <div className="flex h-screen w-full bg-gray-950 text-gray-100 font-sans">
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        lang={lang}
        settings={appSettings}
        onSave={(s) => setAppSettings(s)}
      />

      <Sidebar 
        lang={lang} 
        currentView={currentView}
        selectedCategory={selectedCategory}
        selectedTicker={selectedTicker}
        onNavigate={handleNavigate}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-4">
            {currentView === 'analysis' ? (
                <div className="flex items-center gap-3">
                    <button 
                        onClick={handleBackToList}
                        className="p-1.5 hover:bg-gray-800 rounded-full text-gray-400 transition-colors"
                        title={t.backToList}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </button>
                    <div>
                        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                            {lang === 'zh' ? currentTickerInfo?.nameZh : currentTickerInfo?.nameEn}
                            <span className="text-yellow-500 font-mono text-lg ml-2">
                                {marketData.length > 0 && marketData[marketData.length-1].close.toFixed(2)}
                            </span>
                             <span className="text-gray-500 font-mono text-sm">
                                {currentTickerInfo?.code}
                            </span>
                        </h2>
                    </div>
                    <span className="bg-gray-800 text-xs px-2 py-1 rounded text-gray-400 border border-gray-700">
                    {currentTickerInfo?.exchange}
                    </span>
                </div>
            ) : currentView === 'list' ? (
                 <div className="flex items-center gap-3">
                    {activeGenericFuture && (
                        <button 
                            onClick={handleBackToVarieties}
                            className="p-1.5 hover:bg-gray-800 rounded-full text-gray-400 transition-colors"
                            title={t.backToCat}
                        >
                             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </button>
                    )}
                    <h2 className="text-xl font-semibold text-white">
                        {lang === 'zh' ? '分类报价' : 'Quotes'}
                    </h2>
                 </div>
            ) : (
                <h2 className="text-xl font-semibold text-white">
                    {t.overview}
                </h2>
            )}
          </div>
          <div className="flex items-center gap-4">
             <button
               onClick={toggleLanguage}
               className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700 transition-colors"
             >
               {lang === 'en' ? '中文' : 'English'}
             </button>

             <button 
                onClick={handleRefresh}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors"
                title={t.refresh}
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
               </svg>
             </button>
          </div>
        </header>

        {/* Content Router */}
        {currentView === 'overview' && (
            <div className="flex-1 overflow-hidden">
                <MarketOverview 
                    data={overviewData} 
                    loading={loadingOverview} 
                    lang={lang} 
                    onSectorClick={(cat) => handleNavigate('list', cat)}
                />
            </div>
        )}

        {currentView === 'list' && (
             <div className="flex-1 overflow-hidden">
                <QuoteList 
                    tickers={displayedTickers} 
                    onSelectTicker={handleSelectTicker}
                    lang={lang}
                    categoryTitle={getCategoryTitle()}
                />
            </div>
        )}

        {currentView === 'analysis' && marketData && (
            <div className="flex-1 overflow-hidden p-2 lg:p-4 grid grid-cols-12 gap-4 animate-fade-in bg-black">
                
                {/* Center Panel: Chart & Stats (Width 9/12) */}
                <div className="col-span-12 lg:col-span-9 flex flex-col gap-4 h-full">
                    
                    {/* 1. Chart Section */}
                    <div className="bg-gray-900 rounded-xl border border-gray-800 p-2 shadow-xl flex-1 flex flex-col min-h-0">
                        <div className="flex justify-between items-center px-2 py-1 shrink-0">
                            <h3 className="font-semibold text-gray-300 flex items-center gap-2 text-sm">
                                {t.priceAction}
                            </h3>
                            <div className="flex gap-2">
                                {['D1', 'H1', 'M15'].map(tf => (
                                    <button key={tf} className={`text-xs px-2 py-1 rounded transition-colors ${tf === 'D1' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}>
                                    {tf}
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <div className="flex-1 w-full relative">
                            {loading ? (
                            <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 z-10 backdrop-blur-sm">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                            </div>
                            ) : (
                            <CandlestickChart data={marketData} lang={lang} />
                            )}
                        </div>
                    </div>

                    {/* 2. Analysis / News Tabs (Bottom Section) */}
                    <div className="h-64 bg-gray-900 rounded-xl border border-gray-800 flex flex-col shadow-xl">
                        <div className="flex border-b border-gray-800">
                             <button 
                                onClick={() => setAnalysisTab('ai')}
                                className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${analysisTab === 'ai' ? 'border-purple-500 text-white bg-gray-800' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
                             >
                                 {t.analysis}
                             </button>
                             <button 
                                onClick={() => setAnalysisTab('news')}
                                className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${analysisTab === 'news' ? 'border-yellow-500 text-white bg-gray-800' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
                             >
                                 {t.news}
                             </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                            {analysisTab === 'ai' && (
                                loadingAnalysis ? (
                                    <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-3">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-500"></div>
                                        <span className="text-xs animate-pulse">{t.loading}</span>
                                    </div>
                                ) : analysis ? (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="col-span-2 space-y-2">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                                                    analysis.sentiment === 'Bullish' ? 'bg-green-900/40 text-green-400 border border-green-800' :
                                                    analysis.sentiment === 'Bearish' ? 'bg-red-900/40 text-red-400 border border-red-800' :
                                                    'bg-gray-700/40 text-gray-300 border border-gray-600'
                                                }`}>
                                                    {getSentimentLabel(analysis.sentiment)}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-300 leading-relaxed">
                                                {analysis.summary}
                                            </p>
                                        </div>
                                        <div className="bg-gray-950/50 p-3 rounded-lg flex flex-col justify-center text-xs">
                                            <div className="mb-2">
                                                <span className="text-gray-500 block mb-1">{t.support}</span>
                                                <div className="flex flex-wrap gap-1">
                                                     {analysis.keyLevels.support.map((v, i) => <span key={i} className="bg-green-900/20 text-green-400 px-1.5 py-0.5 rounded font-mono">{v}</span>)}
                                                </div>
                                            </div>
                                            <div>
                                                <span className="text-gray-500 block mb-1">{t.resistance}</span>
                                                <div className="flex flex-wrap gap-1">
                                                     {analysis.keyLevels.resistance.map((v, i) => <span key={i} className="bg-red-900/20 text-red-400 px-1.5 py-0.5 rounded font-mono">{v}</span>)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : <div className="text-gray-500 text-sm">{t.selectTicker}</div>
                            )}

                            {analysisTab === 'news' && (
                                <NewsPanel news={news} lang={lang} />
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Order Book (Width 3/12) */}
                <div className="col-span-12 lg:col-span-3 h-full min-h-[300px]">
                   {orderBook && <OrderBook data={orderBook} lang={lang} />}
                </div>

            </div>
        )}
      </main>
    </div>
  );
};

export default App;
