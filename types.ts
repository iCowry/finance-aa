
export type Language = 'en' | 'zh';

export interface OHLCData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  ma5?: number;
  ma10?: number;
  ma20?: number;
}

export type AssetType = 'stock' | 'future';
export type MarketCategory = 'index' | 'sector' | 'metal' | 'energy' | 'agri' | 'financial';

export interface TickerInfo {
  code: string;
  nameEn: string;
  nameZh: string;
  type: AssetType;
  exchange: string;
  category: MarketCategory | string; // Allow string for composite keys like 'sector:Tech'
  sector?: string; 
  isGeneric?: boolean; // If true, this is a variety (e.g., "Copper") not a contract
  isMain?: boolean;    // If true, this is the dominant contract (主力)
}

export enum TimeFrame {
  D1 = 'D1',
  H1 = 'H1',
  M15 = 'M15'
}

export interface AnalysisResult {
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  summary: string;
  keyLevels: {
    support: number[];
    resistance: number[];
  };
}

export interface SectorData {
  id: string;
  nameEn: string;
  nameZh: string;
  change: number;
  flow: number; 
  category?: string; // The navigation route key (e.g., 'sector:Liquor')
}

export interface LimitStock {
  code: string;
  nameEn: string;
  nameZh: string;
  price: number;
  change: number;
  reason?: string;
}

export interface OrderBookItem {
  price: number;
  volume: number;
  percent: number; // For visual bar width
}

export interface OrderBookData {
  asks: OrderBookItem[]; // Sell orders (Sell 5 down to Sell 1)
  bids: OrderBookItem[]; // Buy orders (Buy 1 down to Buy 5)
}

export interface NewsItem {
  id: string;
  time: string;
  title: string;
  source: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface MarketSnapshot {
  upCount: number;
  downCount: number;
  flatCount: number;
  totalVolume: string;
  sectors: SectorData[];
  limitUp: LimitStock[];
  limitDown: LimitStock[];
}

export interface StockMarketData {
  indices: SectorData[];
  sectors: SectorData[];
  limitUp: LimitStock[];
  limitDown: LimitStock[];
  breadth: {
    up: number;
    down: number;
    flat: number;
  }
}

export interface FutureMarketData {
  hotContracts: SectorData[];
  categories: SectorData[];
  topGainers: LimitStock[];
  topLosers: LimitStock[];
}

export interface GlobalMarketSnapshot {
  stocks: StockMarketData;
  futures: FutureMarketData;
  totalVolume: string;
}

export interface AppSettings {
  apiUrl: string;
  apiKey: string;
  useCustomSource: boolean;
}

export interface Trade {
    price: number;
    volume: number;
    time: string;
    type: 'buy' | 'sell';
}

export type ViewMode = 'overview' | 'list' | 'analysis';
