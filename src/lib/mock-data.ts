import { MerchantData } from "./types";

export const mockData: MerchantData = {
  merchant: {
    id: "m001",
    name: "星辰数码旗舰店",
    logo: "/logo.png",
  },

  products: [
    { id: "p001", name: "无线蓝牙耳机 Pro", category: "数码配件", price: 199, cost: 120, stock: 856, sales: 2340, revenue: 465660, profit: 184860, rating: 4.7 },
    { id: "p002", name: "智能手表 S3", category: "智能穿戴", price: 599, cost: 380, stock: 342, sales: 987, revenue: 591213, profit: 216153, rating: 4.5 },
    { id: "p003", name: "便携充电宝 20000mAh", category: "数码配件", price: 89, cost: 52, stock: 2100, sales: 5678, revenue: 505342, profit: 210086, rating: 4.8 },
    { id: "p004", name: "机械键盘 K87", category: "电脑外设", price: 299, cost: 180, stock: 523, sales: 1456, revenue: 435344, profit: 173264, rating: 4.6 },
    { id: "p005", name: "无线鼠标 Air", category: "电脑外设", price: 79, cost: 45, stock: 1876, sales: 3890, revenue: 307310, profit: 132260, rating: 4.9 },
    { id: "p006", name: "USB-C 扩展坞 7合1", category: "数码配件", price: 159, cost: 95, stock: 654, sales: 2100, revenue: 333900, profit: 134400, rating: 4.4 },
    { id: "p007", name: "降噪头戴耳机 X1", category: "数码配件", price: 459, cost: 280, stock: 234, sales: 678, revenue: 311202, profit: 121362, rating: 4.3 },
    { id: "p008", name: "智能手环 B2", category: "智能穿戴", price: 249, cost: 150, stock: 789, sales: 1678, revenue: 417822, profit: 166122, rating: 4.5 },
    { id: "p009", name: "平板支架 铝合金", category: "电脑外设", price: 69, cost: 35, stock: 2345, sales: 4560, revenue: 314640, profit: 155040, rating: 4.6 },
    { id: "p010", name: "电竞鼠标垫 大号", category: "电脑外设", price: 49, cost: 25, stock: 3456, sales: 6789, revenue: 332661, profit: 162936, rating: 4.7 },
    { id: "p011", name: "蓝牙音箱 M8", category: "数码配件", price: 179, cost: 100, stock: 456, sales: 1234, revenue: 220886, profit: 97486, rating: 4.4 },
    { id: "p012", name: "智能体脂秤 S1", category: "智能穿戴", price: 129, cost: 70, stock: 567, sales: 2345, revenue: 302505, profit: 138355, rating: 4.2 },
    { id: "p013", name: "摄像头高清 1080P", category: "数码配件", price: 139, cost: 80, stock: 345, sales: 890, revenue: 123710, profit: 52510, rating: 4.1 },
    { id: "p014", name: "Type-C 数据线 快充", category: "数码配件", price: 29, cost: 12, stock: 5678, sales: 12340, revenue: 357860, profit: 209780, rating: 4.8 },
    { id: "p015", name: "移动硬盘 1TB", category: "电脑外设", price: 379, cost: 250, stock: 234, sales: 567, revenue: 214893, profit: 73143, rating: 4.5 },
    { id: "p016", name: "桌面收纳盒", category: "电脑外设", price: 39, cost: 18, stock: 4567, sales: 7890, revenue: 307710, profit: 165690, rating: 4.3 },
    { id: "p017", name: "游戏手柄 无线", category: "数码配件", price: 169, cost: 100, stock: 345, sales: 789, revenue: 133341, profit: 54441, rating: 4.4 },
    { id: "p018", name: "智能插座 WiFi", category: "智能穿戴", price: 59, cost: 30, stock: 1234, sales: 3456, revenue: 203904, profit: 100224, rating: 4.6 },
    { id: "p019", name: "显示器挂灯", category: "电脑外设", price: 89, cost: 45, stock: 678, sales: 1234, revenue: 109826, profit: 54296, rating: 4.5 },
    { id: "p020", name: "手机镜头 广角", category: "数码配件", price: 99, cost: 55, stock: 456, sales: 890, revenue: 88110, profit: 39160, rating: 4.0 },
  ],

  dailySales: Array.from({ length: 90 }, (_, i) => {
    const date = new Date(2026, 1, 15);
    date.setDate(date.getDate() + i);
    const baseRevenue = 8000 + Math.random() * 4000;
    const baseOrders = 120 + Math.random() * 60;
    // Weekend boost
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const weekendMultiplier = isWeekend ? 1.3 : 1;
    // Trend: slight upward
    const trend = 1 + i * 0.002;
    return {
      date: date.toISOString().split("T")[0],
      revenue: Math.round(baseRevenue * weekendMultiplier * trend),
      orders: Math.round(baseOrders * weekendMultiplier * trend),
      visitors: Math.round((baseOrders * 10 + Math.random() * 200) * weekendMultiplier * trend),
      conversionRate: parseFloat((3.5 + Math.random() * 2).toFixed(1)),
    };
  }),

  categorySummary: [
    { category: "数码配件", sales: 27765, revenue: 2940597, growth: 12.5 },
    { category: "电脑外设", sales: 29846, revenue: 2376158, growth: 8.3 },
    { category: "智能穿戴", sales: 8466, revenue: 1515444, growth: 23.7 },
  ],

  marketingActivities: [
    {
      id: "act001",
      name: "五月焕新季",
      type: "flash_sale",
      startDate: "2026-05-15",
      endDate: "2026-05-20",
      status: "active",
      budget: 50000,
      revenueBefore: 285000,
      revenueDuring: 520000,
      revenueAfter: 310000,
      orderBefore: 4200,
      orderDuring: 7800,
      orderAfter: 4500,
      products: ["p001", "p003", "p005", "p008", "p014"],
    },
    {
      id: "act002",
      name: "新品首发特惠",
      type: "discount",
      startDate: "2026-04-20",
      endDate: "2026-04-27",
      status: "ended",
      budget: 20000,
      revenueBefore: 180000,
      revenueDuring: 350000,
      revenueAfter: 220000,
      orderBefore: 2800,
      orderDuring: 5600,
      orderAfter: 3200,
      products: ["p002", "p007", "p011"],
    },
    {
      id: "act003",
      name: "满200减30优惠券",
      type: "coupon",
      startDate: "2026-04-01",
      endDate: "2026-04-15",
      status: "ended",
      budget: 30000,
      revenueBefore: 220000,
      revenueDuring: 410000,
      revenueAfter: 260000,
      orderBefore: 3400,
      orderDuring: 6200,
      orderAfter: 3800,
      products: ["p004", "p006", "p009", "p010"],
    },
    {
      id: "act004",
      name: "五一促销周",
      type: "bundling",
      startDate: "2026-04-28",
      endDate: "2026-05-05",
      status: "ended",
      budget: 15000,
      revenueBefore: 240000,
      revenueDuring: 460000,
      revenueAfter: 280000,
      orderBefore: 3600,
      orderDuring: 7000,
      orderAfter: 4100,
      products: ["p001", "p003", "p005", "p012", "p014", "p018"],
    },
  ],

  weeklyReports: [
    {
      id: "wr001",
      weekStart: "2026-05-05",
      weekEnd: "2026-05-11",
      summary: "本周销售额环比增长 8.5%，主要受蓝牙耳机和充电宝热销带动。",
      totalRevenue: 385000,
      totalOrders: 5840,
      avgOrderValue: 65.9,
      topProduct: "便携充电宝 20000mAh",
      revenueGrowth: 8.5,
      orderGrowth: 6.2,
      highlights: [
        "便携充电宝销量突破 1200 件，环比增长 15%",
        "新上架机械键盘 K87 好评率达 98%",
        "店铺收藏新增 2300 人",
      ],
      issues: [
        "智能体脂秤退货率上升至 8%，需关注质量问题",
        "USB-C 扩展坞库存紧张，建议尽快补货",
      ],
    },
    {
      id: "wr002",
      weekStart: "2026-05-12",
      weekEnd: "2026-05-18",
      summary: "五月焕新季活动效果显著，销售额大幅提升，日均订单量突破 1000 单。",
      totalRevenue: 520000,
      totalOrders: 7800,
      avgOrderValue: 66.7,
      topProduct: "无线蓝牙耳机 Pro",
      revenueGrowth: 35.1,
      orderGrowth: 33.6,
      highlights: [
        "五月焕新季首日销售额突破 12 万",
        "蓝牙耳机 Pro 单品日销破 200 件",
        "客单价提升至 66.7 元，环比 +1.2%",
      ],
      issues: [
        "客服咨询量激增 300%，平均响应时间延长至 5 分钟",
        "部分商品库存告急，需调整活动策略",
      ],
    },
    {
      id: "wr003",
      weekStart: "2026-04-28",
      weekEnd: "2026-05-04",
      summary: "五一促销周圆满结束，销售额同比增长 25%，活动效果显著。",
      totalRevenue: 460000,
      totalOrders: 7000,
      avgOrderValue: 65.7,
      topProduct: "无线鼠标 Air",
      revenueGrowth: 22.3,
      orderGrowth: 19.8,
      highlights: [
        "五一活动期间客单价稳定在 65 元以上",
        "无线鼠标 Air 销量突破 350 件",
        "新客户占比提升至 45%",
      ],
      issues: [
        "物流时效因假期影响延迟 1-2 天",
        "部分优惠券叠加使用导致毛利下降 2%",
      ],
    },
  ],

  competitorData: [
    { productName: "无线蓝牙耳机 Pro", category: "数码配件", competitorName: "声美旗舰店", ourPrice: 199, ourSales: 2340, competitorPrice: 189, competitorSales: 3100, avgMarketPrice: 195, marketShare: 18.5 },
    { productName: "智能手表 S3", category: "智能穿戴", competitorName: "华耀数码旗舰店", ourPrice: 599, ourSales: 987, competitorPrice: 649, competitorSales: 1200, avgMarketPrice: 620, marketShare: 12.3 },
    { productName: "便携充电宝 20000mAh", category: "数码配件", competitorName: "闪极旗舰店", ourPrice: 89, ourSales: 5678, competitorPrice: 79, competitorSales: 7200, avgMarketPrice: 85, marketShare: 22.1 },
    { productName: "机械键盘 K87", category: "电脑外设", competitorName: "雷柏旗舰店", ourPrice: 299, ourSales: 1456, competitorPrice: 279, competitorSales: 1800, avgMarketPrice: 290, marketShare: 15.8 },
    { productName: "无线鼠标 Air", category: "电脑外设", competitorName: "罗技旗舰店", ourPrice: 79, ourSales: 3890, competitorPrice: 69, competitorSales: 5200, avgMarketPrice: 74, marketShare: 20.4 },
    { productName: "USB-C 扩展坞", category: "数码配件", competitorName: "绿联旗舰店", ourPrice: 159, ourSales: 2100, competitorPrice: 169, competitorSales: 1800, avgMarketPrice: 162, marketShare: 16.7 },
    { productName: "智能手环 B2", category: "智能穿戴", competitorName: "小米旗舰店", ourPrice: 249, ourSales: 1678, competitorPrice: 229, competitorSales: 2300, avgMarketPrice: 240, marketShare: 14.2 },
    { productName: "电竞鼠标垫 大号", category: "电脑外设", competitorName: "雷蛇旗舰店", ourPrice: 49, ourSales: 6789, competitorPrice: 45, competitorSales: 8000, avgMarketPrice: 47, marketShare: 25.3 },
  ],

  aiQAPresets: [
    {
      id: "qa001",
      question: "上周店铺整体经营情况如何？",
      answer: "上周（5月12日-5月18日）店铺总销售额 **52万元**，环比增长 **35.1%**。总订单量 **7800单**，客单价 **66.7元**。表现最好的商品是「无线蓝牙耳机 Pro」，单周销量突破 **1400件**。主要得益于五月焕新季活动带来的流量增长。",
      chartType: "line",
      chartData: [
        { label: "周一", revenue: 68000, orders: 1020 },
        { label: "周二", revenue: 72000, orders: 1080 },
        { label: "周三", revenue: 75000, orders: 1120 },
        { label: "周四", revenue: 81000, orders: 1210 },
        { label: "周五", revenue: 92000, orders: 1380 },
        { label: "周六", revenue: 105000, orders: 1580 },
        { label: "周日", revenue: 87000, orders: 1410 },
      ],
    },
    {
      id: "qa002",
      question: "销量最高的前5个商品是哪些？",
      answer: "以下是本月销量排行前5的商品：\n\n1️⃣ **Type-C 数据线 快充** — 12,340 件\n2️⃣ **电竞鼠标垫 大号** — 6,789 件\n3️⃣ **便携充电宝 20000mAh** — 5,678 件\n4️⃣ **桌面收纳盒** — 4,567 件\n5️⃣ **平板支架 铝合金** — 4,560 件\n\n数据线类商品跑量能力最强，建议保持稳定供货。",
      chartType: "bar",
      chartData: [
        { name: "Type-C 数据线", sales: 12340 },
        { name: "电竞鼠标垫", sales: 6789 },
        { name: "充电宝 20000mAh", sales: 5678 },
        { name: "桌面收纳盒", sales: 4567 },
        { name: "平板支架", sales: 4560 },
      ],
    },
    {
      id: "qa003",
      question: "最近一次营销活动效果如何？",
      answer: "正在进行中的 **五月焕新季** 效果显著：\n\n📊 **活动前** (5/8-5/14): 日均销售额约 **4.1万元**\n🔥 **活动中** (5/15-至今): 日均销售额约 **7.4万元**，提升 **82%**\n\n参与活动的商品中，「便携充电宝」和「蓝牙耳机 Pro」表现最为突出，销量分别增长了 **120%** 和 **95%**。建议加大这两款商品的推广力度。",
      chartType: "bar",
      chartData: [
        { name: "活动前", revenue: 285000 },
        { name: "活动中", revenue: 520000 },
      ],
    },
    {
      id: "qa004",
      question: "店铺毛利率最高的商品是什么？",
      answer: "以下是毛利率排行 Top 5 的商品：\n\n1️⃣ **Type-C 数据线 快充** — 毛利率 **58.6%**\n2️⃣ **电竞鼠标垫 大号** — 毛利率 **49.0%**\n3️⃣ **桌面收纳盒** — 毛利率 **53.8%**\n4️⃣ **平板支架 铝合金** — 毛利率 **49.3%**\n5️⃣ **便携充电宝 20000mAh** — 毛利率 **41.6%**\n\n数据线类商品虽然单价低，但毛利率高、跑量大，是店铺的重要利润来源。",
      chartType: "bar",
      chartData: [
        { name: "Type-C 数据线", margin: 58.6 },
        { name: "桌面收纳盒", margin: 53.8 },
        { name: "平板支架", margin: 49.3 },
        { name: "电竞鼠标垫", margin: 49.0 },
        { name: "充电宝", margin: 41.6 },
      ],
    },
    {
      id: "qa005",
      question: "本周有哪些经营异常需要关注？",
      answer: "⚠️ 本周需要注意以下异常：\n\n1️⃣ **智能体脂秤 S1** 退货率升至 **8%**（正常范围 3-5%），建议检查产品质量问题\n2️⃣ **USB-C 扩展坞 7合1** 库存仅剩 **654件**，以当前销售速度预计 **10天** 后断货，建议尽快补货\n3️⃣ 客服咨询量因大促激增 **300%**，平均响应时间延长至 **5分钟**，建议临时增加客服人手\n4️⃣ 物流时效受大促影响延迟 **1-2天**，建议在商品页提示用户",
    },
  ],
};
