"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockData } from "@/lib/mock-data";
import type { MarketingActivity } from "@/lib/types";
import { Megaphone, Calendar, DollarSign, TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const typeConfig: Record<
  MarketingActivity["type"],
  { label: string; className: string }
> = {
  discount: {
    label: "折扣",
    className:
      "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200",
  },
  flash_sale: {
    label: "限时抢购",
    className:
      "bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-200",
  },
  coupon: {
    label: "优惠券",
    className:
      "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200",
  },
  bundling: {
    label: "捆绑销售",
    className:
      "bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200",
  },
};

const statusConfig: Record<
  MarketingActivity["status"],
  { label: string; className: string }
> = {
  active: {
    label: "进行中",
    className: "bg-green-100 text-green-700 border-green-200",
  },
  ended: {
    label: "已结束",
    className: "bg-gray-100 text-gray-500 border-gray-200",
  },
  upcoming: {
    label: "即将开始",
    className: "bg-blue-100 text-blue-700 border-blue-200",
  },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatNumber(n: number): string {
  return n.toLocaleString("zh-CN");
}

function ActivityCard({ activity }: { activity: MarketingActivity }) {
  const revenueData = [
    { name: "活动前", revenue: activity.revenueBefore },
    { name: "活动中", revenue: activity.revenueDuring },
    { name: "活动后", revenue: activity.revenueAfter },
  ];

  const orderData = [
    { name: "活动前", orders: activity.orderBefore },
    { name: "活动中", orders: activity.orderDuring },
    { name: "活动后", orders: activity.orderAfter },
  ];

  const typeInfo = typeConfig[activity.type];
  const statusInfo = statusConfig[activity.status];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <CardTitle className="flex items-center gap-2 truncate">
            <Megaphone className="w-4 h-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{activity.name}</span>
          </CardTitle>
          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="outline" className={typeInfo.className}>
              {typeInfo.label}
            </Badge>
            <Badge variant="outline" className={statusInfo.className}>
              {statusInfo.label}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Date and budget info */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(activity.startDate)} - {formatDate(activity.endDate)}
          </span>
          <span className="flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5" />
            预算 &yen;{formatNumber(activity.budget)}
          </span>
        </div>

        {/* Charts grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Revenue chart */}
          <div>
            <h4 className="text-sm font-medium mb-3 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
              收入对比
            </h4>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} barCategoryGap="30%">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis
                    dataKey="name"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    stroke="#9ca3af"
                  />
                  <YAxis
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    stroke="#9ca3af"
                    width={60}
                    tickFormatter={(v: number) =>
                      `${(v / 10000).toFixed(1)}万`
                    }
                  />
                  <Tooltip
                    formatter={(value) => [
                      `¥${formatNumber(Number(value))}`,
                      "收入",
                    ]}
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #e5e7eb",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                      fontSize: "13px",
                    }}
                    cursor={{ fill: "rgba(59, 130, 246, 0.06)" }}
                  />
                  <Bar
                    dataKey="revenue"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders chart */}
          <div>
            <h4 className="text-sm font-medium mb-3 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
              订单量对比
            </h4>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={orderData} barCategoryGap="30%">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis
                    dataKey="name"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    stroke="#9ca3af"
                  />
                  <YAxis
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    stroke="#9ca3af"
                    width={40}
                  />
                  <Tooltip
                    formatter={(value) => [
                      formatNumber(Number(value)),
                      "订单量",
                    ]}
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #e5e7eb",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                      fontSize: "13px",
                    }}
                    cursor={{ fill: "rgba(16, 185, 129, 0.06)" }}
                  />
                  <Bar
                    dataKey="orders"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function MarketingTab() {
  const activities = mockData.marketingActivities;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">营销活动</h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          查看和管理营销活动效果
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
}
