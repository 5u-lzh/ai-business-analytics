"use client";

import { mockData } from "@/lib/mock-data";
import type { DailySale, CategorySummary, Product } from "@/lib/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { DollarSign, ShoppingCart, Users, TrendingDown } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

function formatCurrency(value: number): string {
  return value.toLocaleString("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function formatNumber(value: number): string {
  return value.toLocaleString("zh-CN");
}

/* ------------------------------------------------------------------ */
/*  Metric Card                                                       */
/* ------------------------------------------------------------------ */

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changePositive: boolean;
  icon: React.ReactNode;
}

function MetricCard({
  title,
  value,
  change,
  changePositive,
  icon,
}: MetricCardProps) {
  return (
    <Card className="min-w-0">
      <CardContent className="flex items-start justify-between gap-4 px-4 py-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">{title}</span>
          <span className="text-2xl font-semibold tracking-tight">{value}</span>
          <div className="flex items-center gap-1 text-xs">
            <span
              className={
                changePositive ? "text-emerald-600" : "text-red-500"
              }
            >
              {changePositive ? "↑" : "↓"} {change}
            </span>
            <span className="text-muted-foreground">vs 上月</span>
          </div>
        </div>
        <div className="shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Custom tooltip for the line chart                                 */
/* ------------------------------------------------------------------ */

function LineChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; color: string; name: string }[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border bg-background p-3 shadow-sm">
      <p className="mb-1 text-xs text-muted-foreground">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                    */
/* ------------------------------------------------------------------ */

export function OverviewTab() {
  /* ---- aggregate data ---- */
  const last30Days: DailySale[] = mockData.dailySales.slice(-30);

  const totalRevenue = last30Days.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = last30Days.reduce((sum, d) => sum + d.orders, 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const refundRate = 2.3; // mock

  /* top 10 products by sales */
  const topProducts: Product[] = [...mockData.products]
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 10);

  /* line-chart data: last 30 days */
  const lineData = last30Days.map((d) => ({
    date: d.date.slice(5),   // MM-DD
    revenue: d.revenue,
  }));

  /* pie-chart data */
  const pieData: { name: string; value: number }[] =
    mockData.categorySummary.map((c: CategorySummary) => ({
      name: c.category,
      value: c.revenue,
    }));

  const PIE_COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

  const metricCards: MetricCardProps[] = [
    {
      title: "总销售额",
      value: formatCurrency(totalRevenue),
      change: "12.5%",
      changePositive: true,
      icon: <DollarSign size={22} />,
    },
    {
      title: "总订单量",
      value: formatNumber(totalOrders),
      change: "8.3%",
      changePositive: true,
      icon: <ShoppingCart size={22} />,
    },
    {
      title: "客单价",
      value: formatCurrency(avgOrderValue),
      change: "5.1%",
      changePositive: true,
      icon: <Users size={22} />,
    },
    {
      title: "退款率",
      value: `${refundRate}%`,
      change: "0.3%",
      changePositive: false,
      icon: <TrendingDown size={22} />,
    },
  ];

  /* ---- render ---- */
  return (
    <div className="flex flex-col gap-6">
      {/* ---- Metric Cards ---- */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </div>

      {/* ---- Charts Row ---- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-7">
        {/* Line chart: last 30 days daily sales */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>近30日销售额趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={lineData}
                  margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v: number) => `¥${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<LineChartTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    name="销售额"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie chart: category distribution */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>类目销售分布</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                  >
                    {pieData.map((_entry, i) => (
                      <Cell
                        key={`cell-${i}`}
                        fill={PIE_COLORS[i % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value))}
                  />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={8}
                    formatter={(value: string) => (
                      <span className="text-sm text-muted-foreground">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Category mini table */}
            <div className="mt-4 space-y-2">
              {mockData.categorySummary.map((cat: CategorySummary, i: number) => (
                <div
                  key={cat.category}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: PIE_COLORS[i] }}
                    />
                    <span>{cat.category}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium tabular-nums">
                      {formatCurrency(cat.revenue)}
                    </span>
                    <span className="text-emerald-600 text-xs">
                      ↑ {cat.growth}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ---- Top Products Table ---- */}
      <Card>
        <CardHeader>
          <CardTitle>热销商品 Top 10</CardTitle>
        </CardHeader>
        <CardContent className="p-0 sm:px-4 sm:pb-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  <th className="whitespace-nowrap px-4 py-3 font-medium sm:pl-0">
                    排名
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">
                    商品名称
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">
                    类目
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 text-right font-medium">
                    销量
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 text-right font-medium">
                    销售额
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 text-right font-medium">
                    利润
                  </th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, i) => (
                  <tr
                    key={product.id}
                    className="border-b last:border-b-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3 sm:pl-0">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                          i < 3
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {i + 1}
                      </span>
                    </td>
                    <td className="max-w-[200px] truncate px-4 py-3 font-medium">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatNumber(product.sales)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-medium">
                      {formatCurrency(product.revenue)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-emerald-600">
                      {formatCurrency(product.profit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
