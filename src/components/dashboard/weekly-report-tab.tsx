"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, TrendingUp, AlertTriangle, CheckCircle2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockData } from "@/lib/mock-data";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("zh-CN").format(value);
}

function formatWeekRange(weekStart: string, weekEnd: string): string {
  const start = weekStart.replace(/-/g, "/");
  const end = weekEnd.replace(/-/g, "/");
  return `${start} - ${end}`;
}

function GrowthBadge({ value, suffix = "%" }: { value: number; suffix?: string }) {
  const isPositive = value >= 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-medium",
        isPositive ? "text-emerald-600" : "text-red-500",
      )}
    >
      <TrendingUp
        className={cn(
          "size-3",
          !isPositive && "rotate-180",
        )}
      />
      {isPositive ? "+" : ""}
      {value.toFixed(1)}
      {suffix}
    </span>
  );
}

export function WeeklyReportTab() {
  const { weeklyReports } = mockData;

  if (weeklyReports.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16">
          <FileText className="size-12 text-muted-foreground/40 mb-4" />
          <p className="text-muted-foreground">暂无周报数据</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <FileText className="size-5 text-blue-600" />
        <h2 className="text-lg font-semibold">经营周报</h2>
        <Badge variant="secondary" className="ml-1 text-xs">
          共 {weeklyReports.length} 期
        </Badge>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {weeklyReports.map((report) => {
          return (
            <Card key={report.id} className="flex flex-col">
              {/* Header: Week Range */}
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="size-3.5" />
                    <span>{formatWeekRange(report.weekStart, report.weekEnd)}</span>
                  </div>
                  <Badge variant="outline" className="text-[11px] shrink-0">
                    周报
                  </Badge>
                </div>
                <CardTitle className="text-sm font-medium leading-relaxed mt-1.5">
                  {report.summary}
                </CardTitle>
              </CardHeader>

              {/* Metrics */}
              <CardContent className="flex-1 space-y-4 pb-4">
                {/* KPI Row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-blue-50/60 p-3 text-center">
                    <p className="text-[11px] text-muted-foreground mb-1">总销售额</p>
                    <p className="text-sm font-bold text-blue-700 tabular-nums">
                      {formatCurrency(report.totalRevenue)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-emerald-50/60 p-3 text-center">
                    <p className="text-[11px] text-muted-foreground mb-1">总订单量</p>
                    <p className="text-sm font-bold text-emerald-700 tabular-nums">
                      {formatNumber(report.totalOrders)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-violet-50/60 p-3 text-center">
                    <p className="text-[11px] text-muted-foreground mb-1">客单价</p>
                    <p className="text-sm font-bold text-violet-700 tabular-nums">
                      {formatCurrency(report.avgOrderValue)}
                    </p>
                  </div>
                </div>

                {/* Top Product & Growth */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-muted-foreground">热销商品:</span>
                    <Badge variant="secondary" className="text-[11px] font-medium max-w-[160px] truncate">
                      {report.topProduct}
                    </Badge>
                  </div>
                </div>

                {/* Growth Indicators */}
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-muted-foreground">销售额增长:</span>
                    <GrowthBadge value={report.revenueGrowth} />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-muted-foreground">订单量增长:</span>
                    <GrowthBadge value={report.orderGrowth} />
                  </div>
                </div>

                {/* Highlights */}
                {report.highlights.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="size-3.5" />
                      <span>亮点</span>
                    </div>
                    <ul className="space-y-1">
                      {report.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-1.5 text-xs text-muted-foreground"
                        >
                          <span className="mt-0.5 block size-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Issues */}
                {report.issues.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1 text-xs font-medium text-amber-700">
                      <AlertTriangle className="size-3.5" />
                      <span>问题</span>
                    </div>
                    <ul className="space-y-1">
                      {report.issues.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-1.5 text-xs text-muted-foreground"
                        >
                          <span className="mt-0.5 block size-1.5 shrink-0 rounded-full bg-amber-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
