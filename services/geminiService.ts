
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, OHLCData, Language, MarketSnapshot, OrderBookData, NewsItem } from "../types";

// NOTE: In a production environment, AkShare data would come from the Python FastAPI backend.
// Since this is a frontend-only demo, we use Gemini to simulate realistic market data and perform analysis.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMockMarketData = async (ticker: string, days: number = 60): Promise<OHLCData[]> => {
  const model = "gemini-2.5-flash";
  const prompt = `Generate realistic JSON OHLC (Open, High, Low, Close, Volume) daily data for ${ticker} for the last ${days} days. 
  The data should follow a realistic trend (uptrend, downtrend, or consolidation). 
  Return ONLY the JSON array. Format: [{ "date": "YYYY-MM-DD", "open": number, "high": number, "low": number, "close": number, "volume": number }]`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING },
              open: { type: Type.NUMBER },
              high: { type: Type.NUMBER },
              low: { type: Type.NUMBER },
              close: { type: Type.NUMBER },
              volume: { type: Type.NUMBER },
            },
            required: ["date", "open", "high", "low", "close", "volume"]
          }
        }
      }
    });

    let data: OHLCData[] = [];
    if (response.text) {
      data = JSON.parse(response.text) as OHLCData[];
    } else {
       throw new Error("No data");
    }

    // Calculate Moving Averages (MA5, MA10, MA20)
    return data.map((item, index, array) => {
        const getAvg = (period: number) => {
            if (index < period - 1) return undefined;
            const slice = array.slice(index - period + 1, index + 1);
            const sum = slice.reduce((acc, curr) => acc + curr.close, 0);
            return sum / period;
        };
        return {
            ...item,
            ma5: getAvg(5),
            ma10: getAvg(10),
            ma20: getAvg(20)
        };
    });

  } catch (error) {
    console.error("Failed to generate mock data:", error);
    // Fallback static data if API fails to avoid app crash
    const staticData = Array.from({ length: 30 }).map((_, i) => ({
      date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
      open: 100 + i,
      high: 105 + i,
      low: 99 + i,
      close: 102 + i,
      volume: 1000000 + (Math.random() * 500000)
    }));

    // Add MA to fallback data
     return staticData.map((item, index, array) => {
        const getAvg = (period: number) => {
            if (index < period - 1) return undefined;
            const slice = array.slice(index - period + 1, index + 1);
            const sum = slice.reduce((acc, curr) => acc + curr.close, 0);
            return sum / period;
        };
        return { ...item, ma5: getAvg(5), ma10: getAvg(10), ma20: getAvg(20) };
    });
  }
};

export const generateOrderBook = (currentPrice: number): OrderBookData => {
    // Generate 5 levels of asks and bids around the current price
    const spread = currentPrice * 0.0002; // Tight spread
    
    const asks = Array.from({ length: 5 }).map((_, i) => ({
        price: currentPrice + spread * (5 - i),
        volume: Math.floor(Math.random() * 100) + 10,
        percent: Math.random() * 100
    })); // High to Low for display (Sell 5 -> Sell 1)

    const bids = Array.from({ length: 5 }).map((_, i) => ({
        price: currentPrice - spread * (i + 1),
        volume: Math.floor(Math.random() * 100) + 10,
        percent: Math.random() * 100
    }));

    return { asks, bids };
};

export const generateNews = (lang: Language): NewsItem[] => {
    const isZh = lang === 'zh';
    const now = new Date();
    
    const templates = isZh ? [
        { title: "主力资金净流入超5亿元，机构抢筹明显", sentiment: 'positive' as const },
        { title: "行业发布重大利好政策，板块异动拉升", sentiment: 'positive' as const },
        { title: "由于全球需求放缓，库存小幅增加", sentiment: 'negative' as const },
        { title: "公司发布季度财报预告，业绩符合预期", sentiment: 'neutral' as const },
        { title: "大宗交易成交20万手，溢价率0.5%", sentiment: 'neutral' as const },
        { title: "北向资金今日大幅净买入", sentiment: 'positive' as const },
    ] : [
        { title: "Net capital inflow exceeds 500M, institutional buying detected", sentiment: 'positive' as const },
        { title: "Sector rallies on new policy support", sentiment: 'positive' as const },
        { title: "Inventories rise as global demand slows", sentiment: 'negative' as const },
        { title: "Company releases quarterly earnings forecast, matching expectations", sentiment: 'neutral' as const },
        { title: "Block trade executed for 200k lots", sentiment: 'neutral' as const },
        { title: "Northbound capital net buying surges", sentiment: 'positive' as const },
    ];

    return templates.map((t, i) => {
        const time = new Date(now.getTime() - i * 15 * 60000); // 15 mins apart
        return {
            id: `news-${i}`,
            time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            title: t.title,
            source: isZh ? '财联社' : 'Bloomberg',
            sentiment: t.sentiment
        };
    });
};

export const analyzeMarketTrend = async (ticker: string, data: OHLCData[], lang: Language): Promise<AnalysisResult> => {
  const recentData = data.slice(-15); // Analyze last 15 periods
  const dataStr = JSON.stringify(recentData);
  
  const languageInstruction = lang === 'zh' 
    ? "Provide the summary in Simplified Chinese. Keep sentiment values in English (Bullish, Bearish, Neutral) for code parsing." 
    : "Provide the summary in English.";

  const prompt = `You are a quantitative financial analyst. Analyze the following OHLC data for ${ticker}.
  Provide a structured analysis including market sentiment, a brief summary of the trend, and key support/resistance levels.
  ${languageInstruction}
  
  Data: ${dataStr}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: { type: Type.STRING, enum: ["Bullish", "Bearish", "Neutral"] },
            summary: { type: Type.STRING },
            keyLevels: {
              type: Type.OBJECT,
              properties: {
                support: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                resistance: { type: Type.ARRAY, items: { type: Type.NUMBER } },
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("Analysis failed");
  } catch (error) {
    console.error("Analysis error:", error);
    return {
      sentiment: "Neutral",
      summary: lang === 'zh' ? "暂时无法执行 AI 分析。" : "Unable to perform AI analysis at this time.",
      keyLevels: { support: [], resistance: [] }
    };
  }
};

export const getMarketSnapshot = async (): Promise<MarketSnapshot> => {
  // Simulate API latency
  await new Promise(resolve => setTimeout(resolve, 800));

  const sectors = [
    { id: '1', nameEn: 'Semiconductor', nameZh: '半导体', change: 2.45, flow: 1500, category: 'sector:Semi' },
    { id: '2', nameEn: 'Liquor', nameZh: '白酒', change: -1.2, flow: -800, category: 'sector:Liquor' },
    { id: '3', nameEn: 'New Energy', nameZh: '新能源', change: 1.8, flow: 1200, category: 'sector:Auto' },
    { id: '4', nameEn: 'Finance', nameZh: '金融', change: 0.3, flow: 200, category: 'sector:Finance' },
    { id: '5', nameEn: 'Pharma', nameZh: '医药', change: 0.8, flow: 450, category: 'sector:Pharma' },
    { id: '6', nameEn: 'Cyclicals', nameZh: '周期', change: -0.4, flow: -150, category: 'sector:Cyclical' },
    { id: '7', nameEn: 'Precious Metals', nameZh: '贵金属', change: 1.5, flow: 900, category: 'metal:Precious' },
    { id: '8', nameEn: 'Chemicals', nameZh: '化工', change: -0.5, flow: -100, category: 'energy:Chemicals' },
  ];

  const limitUp = [
    { code: 'sh688981', nameEn: 'SMIC', nameZh: '中芯国际', price: 54.50, change: 11.20 },
    { code: 'sz300750', nameEn: 'CATL', nameZh: '宁德时代', price: 195.00, change: 8.50 }, 
    { code: 'sh601127', nameEn: 'Seres', nameZh: '赛力斯', price: 92.40, change: 10.00 },
    { code: 'sz002230', nameEn: 'iFlytek', nameZh: '科大讯飞', price: 45.20, change: 10.00 },
    { code: 'sh600418', nameEn: 'JAC Motors', nameZh: '江淮汽车', price: 18.25, change: 9.98 },
  ];

  const limitDown = [
    { code: 'sz000002', nameEn: 'Vanke A', nameZh: '万科A', price: 7.80, change: -4.50 },
    { code: 'sh600519', nameEn: 'Moutai', nameZh: '贵州茅台', price: 1580.00, change: -1.8 },
    { code: 'sz002415', nameEn: 'Hikvision', nameZh: '海康威视', price: 28.50, change: -3.20 },
    { code: 'sh601888', nameEn: 'China Tourism', nameZh: '中国中免', price: 72.10, change: -2.4 },
    { code: 'sh601012', nameEn: 'Longi Green', nameZh: '隆基绿能', price: 17.50, change: -3.8 },
  ];

  return {
    upCount: 3240,
    downCount: 1520,
    flatCount: 180,
    totalVolume: '920B',
    sectors,
    limitUp,
    limitDown
  };
};
