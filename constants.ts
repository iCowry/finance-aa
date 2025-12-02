
import { TickerInfo } from './types';

export const ALL_TICKERS: TickerInfo[] = [
  // --- A-Share Indices (Market Indicators) ---
  { code: 'sh000001', nameEn: 'SSE Composite', nameZh: '上证指数', type: 'stock', exchange: 'SSE', category: 'index' },
  { code: 'sz399001', nameEn: 'SZSE Component', nameZh: '深证成指', type: 'stock', exchange: 'SZSE', category: 'index' },
  { code: 'sz399006', nameEn: 'ChiNext Index', nameZh: '创业板指', type: 'stock', exchange: 'SZSE', category: 'index' },
  { code: 'sh000688', nameEn: 'STAR 50', nameZh: '科创50', type: 'stock', exchange: 'SSE', category: 'index' },
  { code: 'sh000300', nameEn: 'CSI 300', nameZh: '沪深300', type: 'stock', exchange: 'SSE', category: 'index' },
  { code: 'sh000016', nameEn: 'SSE 50', nameZh: '上证50', type: 'stock', exchange: 'SSE', category: 'index' },
  { code: 'sh000905', nameEn: 'CSI 500', nameZh: '中证500', type: 'stock', exchange: 'SSE', category: 'index' },
  { code: 'sh000852', nameEn: 'CSI 1000', nameZh: '中证1000', type: 'stock', exchange: 'SSE', category: 'index' },

  // --- Sector: Technology / Semiconductor (Hard Tech) ---
  { code: 'sh688981', nameEn: 'SMIC', nameZh: '中芯国际', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Semi' },
  { code: 'sz002371', nameEn: 'Naura Tech', nameZh: '北方华创', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Semi' },
  { code: 'sh688256', nameEn: 'Cambricon', nameZh: '寒武纪', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Semi' },
  { code: 'sh603501', nameEn: 'Will Semi', nameZh: '韦尔股份', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Semi' },
  { code: 'sz300014', nameEn: 'EVE Energy', nameZh: '亿纬锂能', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Semi' }, // Often grouped with tech/energy
  { code: 'sh688041', nameEn: 'Hygon Info', nameZh: '海光信息', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Semi' },
  { code: 'sh601138', nameEn: 'Foxconn Ind', nameZh: '工业富联', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Semi' },
  { code: 'sz002230', nameEn: 'iFlytek', nameZh: '科大讯飞', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Semi' },

  // --- Sector: New Energy / Auto ---
  { code: 'sz300750', nameEn: 'CATL', nameZh: '宁德时代', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Auto' },
  { code: 'sz002594', nameEn: 'BYD', nameZh: '比亚迪', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Auto' },
  { code: 'sh601127', nameEn: 'Seres Group', nameZh: '赛力斯', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Auto' },
  { code: 'sh600418', nameEn: 'JAC Motors', nameZh: '江淮汽车', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Auto' },
  { code: 'sz002460', nameEn: 'Ganfeng Lithium', nameZh: '赣锋锂业', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Auto' },
  { code: 'sz000009', nameEn: 'China Baoan', nameZh: '中国宝安', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Auto' },
  { code: 'sh601012', nameEn: 'Longi Green', nameZh: '隆基绿能', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Auto' }, // Solar
  { code: 'sz300274', nameEn: 'Sungrow', nameZh: '阳光电源', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Auto' }, // Solar/Inverter

  // --- Sector: Consumption / Liquor ---
  { code: 'sh600519', nameEn: 'Kweichow Moutai', nameZh: '贵州茅台', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Liquor' },
  { code: 'sz000858', nameEn: 'Wuliangye', nameZh: '五粮液', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Liquor' },
  { code: 'sz000568', nameEn: 'Luzhou Laojiao', nameZh: '泸州老窖', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Liquor' },
  { code: 'sh600809', nameEn: 'Shanxi Fenwine', nameZh: '山西汾酒', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Liquor' },
  { code: 'sh601888', nameEn: 'China Tourism', nameZh: '中国中免', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Liquor' },
  { code: 'sh603288', nameEn: 'Haitian Flavor', nameZh: '海天味业', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Liquor' },
  { code: 'sz002714', nameEn: 'Muyuan Foods', nameZh: '牧原股份', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Liquor' },

  // --- Sector: Finance / Real Estate ---
  { code: 'sh601318', nameEn: 'Ping An', nameZh: '中国平安', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Finance' },
  { code: 'sh600036', nameEn: 'China Merchants Bank', nameZh: '招商银行', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Finance' },
  { code: 'sh600030', nameEn: 'CITIC Sec', nameZh: '中信证券', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Finance' },
  { code: 'sh601166', nameEn: 'Industrial Bank', nameZh: '兴业银行', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Finance' },
  { code: 'sz000002', nameEn: 'Vanke A', nameZh: '万科A', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Finance' },
  { code: 'sh600048', nameEn: 'Poly Develop', nameZh: '保利发展', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Finance' },
  { code: 'sh601088', nameEn: 'China Shenhua', nameZh: '中国神华', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Finance' }, // High Dividend

  // --- Sector: Healthcare / Pharma ---
  { code: 'sh600276', nameEn: 'Hengrui Med', nameZh: '恒瑞医药', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Pharma' },
  { code: 'sz300760', nameEn: 'Mindray Bio', nameZh: '迈瑞医疗', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Pharma' },
  { code: 'sh603259', nameEn: 'WuXi AppTec', nameZh: '药明康德', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Pharma' },
  { code: 'sz000538', nameEn: 'Yunnan Baiyao', nameZh: '云南白药', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Pharma' },
  { code: 'sz300015', nameEn: 'Aier Eye', nameZh: '爱尔眼科', type: 'stock', exchange: 'SZSE', category: 'sector', sector: 'Pharma' },
  { code: 'sh600436', nameEn: 'Pien Tze Huang', nameZh: '片仔癀', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Pharma' },

  // --- Sector: Cyclicals / Resources (Gold, Steel, Oil) ---
  { code: 'sh601899', nameEn: 'Zijin Mining', nameZh: '紫金矿业', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Cyclical' },
  { code: 'sh600547', nameEn: 'Shandong Gold', nameZh: '山东黄金', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Cyclical' },
  { code: 'sh601857', nameEn: 'PetroChina', nameZh: '中国石油', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Cyclical' },
  { code: 'sh600028', nameEn: 'Sinopec', nameZh: '中国石化', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Cyclical' },
  { code: 'sh600019', nameEn: 'Baosteel', nameZh: '宝钢股份', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Cyclical' },
  { code: 'sh600050', nameEn: 'China Unicom', nameZh: '中国联通', type: 'stock', exchange: 'SSE', category: 'sector', sector: 'Cyclical' },

  // --- Futures: Precious Metals ---
  { code: 'au', nameEn: 'Gold', nameZh: '黄金', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Precious', isGeneric: true },
  { code: 'ag', nameEn: 'Silver', nameZh: '白银', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Precious', isGeneric: true },

  // --- Futures: Base Metals ---
  { code: 'cu', nameEn: 'Copper', nameZh: '铜', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Base', isGeneric: true },
  { code: 'al', nameEn: 'Aluminum', nameZh: '铝', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Base', isGeneric: true },
  { code: 'zn', nameEn: 'Zinc', nameZh: '锌', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Base', isGeneric: true },
  { code: 'pb', nameEn: 'Lead', nameZh: '铅', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Base', isGeneric: true },
  { code: 'ni', nameEn: 'Nickel', nameZh: '镍', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Base', isGeneric: true },
  { code: 'sn', nameEn: 'Tin', nameZh: '锡', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Base', isGeneric: true },
  { code: 'bc', nameEn: 'Intl Copper', nameZh: '国际铜', type: 'future', exchange: 'INE', category: 'metal', sector: 'Base', isGeneric: true },

  // --- Futures: Ferrous Metals (Black) ---
  { code: 'rb', nameEn: 'Rebar', nameZh: '螺纹钢', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Black', isGeneric: true },
  { code: 'hc', nameEn: 'Hot Rolled Coil', nameZh: '热轧卷板', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Black', isGeneric: true },
  { code: 'ss', nameEn: 'Stainless Steel', nameZh: '不锈钢', type: 'future', exchange: 'SHFE', category: 'metal', sector: 'Black', isGeneric: true },
  { code: 'i', nameEn: 'Iron Ore', nameZh: '铁矿石', type: 'future', exchange: 'DCE', category: 'metal', sector: 'Black', isGeneric: true },
  { code: 'j', nameEn: 'Coke', nameZh: '焦炭', type: 'future', exchange: 'DCE', category: 'metal', sector: 'Black', isGeneric: true },
  { code: 'jm', nameEn: 'Coking Coal', nameZh: '焦煤', type: 'future', exchange: 'DCE', category: 'metal', sector: 'Black', isGeneric: true },
  { code: 'sf', nameEn: 'SiMn', nameZh: '硅锰', type: 'future', exchange: 'CZCE', category: 'metal', sector: 'Black', isGeneric: true },
  { code: 'sm', nameEn: 'Ferrosilicon', nameZh: '硅铁', type: 'future', exchange: 'CZCE', category: 'metal', sector: 'Black', isGeneric: true },

  // --- Futures: Energy ---
  { code: 'sc', nameEn: 'Crude Oil', nameZh: '原油', type: 'future', exchange: 'INE', category: 'energy', sector: 'Energy', isGeneric: true },
  { code: 'fu', nameEn: 'Fuel Oil', nameZh: '燃油', type: 'future', exchange: 'SHFE', category: 'energy', sector: 'Energy', isGeneric: true },
  { code: 'lu', nameEn: 'Low Sulfur Fuel', nameZh: '低硫燃油', type: 'future', exchange: 'INE', category: 'energy', sector: 'Energy', isGeneric: true },
  { code: 'pg', nameEn: 'LPG', nameZh: '液化石油气', type: 'future', exchange: 'DCE', category: 'energy', sector: 'Energy', isGeneric: true },
  
  // --- Futures: Chemicals ---
  { code: 'ta', nameEn: 'PTA', nameZh: 'PTA', type: 'future', exchange: 'CZCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'v', nameEn: 'PVC', nameZh: 'PVC', type: 'future', exchange: 'DCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'pp', nameEn: 'Polypropylene', nameZh: '聚丙烯', type: 'future', exchange: 'DCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'l', nameEn: 'Plastic', nameZh: '塑料', type: 'future', exchange: 'DCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'ma', nameEn: 'Methanol', nameZh: '甲醇', type: 'future', exchange: 'CZCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'eg', nameEn: 'Ethylene Glycol', nameZh: '乙二醇', type: 'future', exchange: 'DCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'eb', nameEn: 'Styrene', nameZh: '苯乙烯', type: 'future', exchange: 'DCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'ur', nameEn: 'Urea', nameZh: '尿素', type: 'future', exchange: 'CZCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'sa', nameEn: 'Soda Ash', nameZh: '纯碱', type: 'future', exchange: 'CZCE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'sp', nameEn: 'Paper Pulp', nameZh: '纸浆', type: 'future', exchange: 'SHFE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'nr', nameEn: 'Nr Rubber', nameZh: '20号胶', type: 'future', exchange: 'INE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'ru', nameEn: 'Rubber', nameZh: '橡胶', type: 'future', exchange: 'SHFE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'bu', nameEn: 'Bitumen', nameZh: '沥青', type: 'future', exchange: 'SHFE', category: 'energy', sector: 'Chemicals', isGeneric: true },
  { code: 'fg', nameEn: 'Glass', nameZh: '玻璃', type: 'future', exchange: 'CZCE', category: 'energy', sector: 'Chemicals', isGeneric: true },

  // --- Futures: Agriculture (Grains/Oils/Softs) ---
  { code: 'm', nameEn: 'Soybean Meal', nameZh: '豆粕', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Grains', isGeneric: true },
  { code: 'y', nameEn: 'Soybean Oil', nameZh: '豆油', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Oils', isGeneric: true },
  { code: 'a', nameEn: 'Soybean No.1', nameZh: '豆一', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Grains', isGeneric: true },
  { code: 'b', nameEn: 'Soybean No.2', nameZh: '豆二', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Grains', isGeneric: true },
  { code: 'p', nameEn: 'Palm Oil', nameZh: '棕榈油', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Oils', isGeneric: true },
  { code: 'oi', nameEn: 'Rapeseed Oil', nameZh: '菜油', type: 'future', exchange: 'CZCE', category: 'agri', sector: 'Oils', isGeneric: true },
  { code: 'rm', nameEn: 'Rapeseed Meal', nameZh: '菜粕', type: 'future', exchange: 'CZCE', category: 'agri', sector: 'Grains', isGeneric: true },
  { code: 'c', nameEn: 'Corn', nameZh: '玉米', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Grains', isGeneric: true },
  { code: 'cs', nameEn: 'Corn Starch', nameZh: '淀粉', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Grains', isGeneric: true },
  { code: 'sr', nameEn: 'Sugar', nameZh: '白糖', type: 'future', exchange: 'CZCE', category: 'agri', sector: 'Softs', isGeneric: true },
  { code: 'cf', nameEn: 'Cotton', nameZh: '棉花', type: 'future', exchange: 'CZCE', category: 'agri', sector: 'Softs', isGeneric: true },
  { code: 'jd', nameEn: 'Egg', nameZh: '鸡蛋', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Livestock', isGeneric: true },
  { code: 'lh', nameEn: 'Live Hog', nameZh: '生猪', type: 'future', exchange: 'DCE', category: 'agri', sector: 'Livestock', isGeneric: true },
  { code: 'ap', nameEn: 'Apple', nameZh: '苹果', type: 'future', exchange: 'CZCE', category: 'agri', sector: 'Softs', isGeneric: true },
  { code: 'cj', nameEn: 'Red Date', nameZh: '红枣', type: 'future', exchange: 'CZCE', category: 'agri', sector: 'Softs', isGeneric: true },
  { code: 'pk', nameEn: 'Peanut', nameZh: '花生', type: 'future', exchange: 'CZCE', category: 'agri', sector: 'Oils', isGeneric: true },

  // --- Futures: Financial ---
  { code: 'IF', nameEn: 'CSI 300', nameZh: '沪深300', type: 'future', exchange: 'CFFEX', category: 'financial', sector: 'Index', isGeneric: true },
  { code: 'IC', nameEn: 'CSI 500', nameZh: '中证500', type: 'future', exchange: 'CFFEX', category: 'financial', sector: 'Index', isGeneric: true },
  { code: 'IM', nameEn: 'CSI 1000', nameZh: '中证1000', type: 'future', exchange: 'CFFEX', category: 'financial', sector: 'Index', isGeneric: true },
  { code: 'IH', nameEn: 'SSE 50', nameZh: '上证50', type: 'future', exchange: 'CFFEX', category: 'financial', sector: 'Index', isGeneric: true },
  { code: 'T', nameEn: '10Y Treasury', nameZh: '10年期国债', type: 'future', exchange: 'CFFEX', category: 'financial', sector: 'Bonds', isGeneric: true },
  { code: 'TF', nameEn: '5Y Treasury', nameZh: '5年期国债', type: 'future', exchange: 'CFFEX', category: 'financial', sector: 'Bonds', isGeneric: true },
  { code: 'TS', nameEn: '2Y Treasury', nameZh: '2年期国债', type: 'future', exchange: 'CFFEX', category: 'financial', sector: 'Bonds', isGeneric: true },
];
