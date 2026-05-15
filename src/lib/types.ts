export interface Merchant {
  id: string;
  name: string;
  logo?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sales: number;
  revenue: number;
  profit: number;
  rating: number;
  image?: string;
}

export interface DailySale {
  date: string;
  revenue: number;
  orders: number;
  visitors: number;
  conversionRate: number;
}

export interface CategorySummary {
  category: string;
  sales: number;
  revenue: number;
  growth: number;
}

export interface MarketingActivity {
  id: string;
  name: string;
  type: "discount" | "flash_sale" | "coupon" | "bundling";
  startDate: string;
  endDate: string;
  status: "active" | "ended" | "upcoming";
  budget: number;
  revenueBefore: number;
  revenueDuring: number;
  revenueAfter: number;
  orderBefore: number;
  orderDuring: number;
  orderAfter: number;
  products: string[];
}

export interface WeeklyReport {
  id: string;
  weekStart: string;
  weekEnd: string;
  summary: string;
  totalRevenue: number;
  totalOrders: number;
  avgOrderValue: number;
  topProduct: string;
  revenueGrowth: number;
  orderGrowth: number;
  highlights: string[];
  issues: string[];
}

export interface CompetitorProduct {
  productName: string;
  category: string;
  competitorName: string;
  ourPrice: number;
  ourSales: number;
  competitorPrice: number;
  competitorSales: number;
  avgMarketPrice: number;
  marketShare: number;
}

export interface AIQA {
  id: string;
  question: string;
  answer: string;
  chartType?: "bar" | "line" | "pie";
  chartData?: any[];
}

export interface MerchantData {
  merchant: Merchant;
  products: Product[];
  dailySales: DailySale[];
  categorySummary: CategorySummary[];
  marketingActivities: MarketingActivity[];
  weeklyReports: WeeklyReport[];
  competitorData: CompetitorProduct[];
  aiQAPresets: AIQA[];
}
