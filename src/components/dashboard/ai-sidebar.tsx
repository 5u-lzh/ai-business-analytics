"use client";

import { useState } from "react";
import { Bot, MessageSquare, ChevronRight } from "lucide-react";
import {
  BarChart,
  Bar,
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
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { mockData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const CHART_COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899"];

interface QAItem {
  id: string;
  question: string;
  answer: string;
  chartType?: "bar" | "line" | "pie";
  chartData?: Record<string, unknown>[];
}

export function AISidebar() {
  const presets: QAItem[] = mockData.aiQAPresets;
  const [selectedId, setSelectedId] = useState<string>(presets[0]?.id ?? "");
  const selectedQA = presets.find((qa) => qa.id === selectedId);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3.5 border-b">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-sm">
          <Bot className="w-4.5 h-4.5 text-white" />
        </div>
        <div className="flex flex-col">
          <h2 className="text-sm font-semibold text-foreground">AI 智能助手</h2>
          <p className="text-[11px] text-muted-foreground leading-tight">
            选择问题，智能分析经营数据
          </p>
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto">
        {/* Preset Questions */}
        <div className="px-4 pt-3.5 pb-1.5">
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <span className="w-1 h-3.5 rounded-full bg-blue-500 inline-block" />
            建议问题
          </p>
          <div className="space-y-1">
            {presets.map((qa) => {
              const isActive = selectedId === qa.id;
              return (
                <button
                  key={qa.id}
                  onClick={() => setSelectedId(qa.id)}
                  className={cn(
                    "w-full text-left flex items-start gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all duration-150",
                    isActive
                      ? "bg-blue-50 text-blue-700 font-medium shadow-sm ring-1 ring-blue-200"
                      : "text-foreground hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  <MessageSquare
                    className={cn(
                      "w-3.5 h-3.5 mt-0.5 shrink-0 transition-colors",
                      isActive ? "text-blue-500" : "text-muted-foreground"
                    )}
                  />
                  <span className="flex-1 leading-snug">{qa.question}</span>
                  <ChevronRight
                    className={cn(
                      "w-3.5 h-3.5 mt-0.5 shrink-0 transition-all duration-150",
                      isActive
                        ? "text-blue-500 rotate-90"
                        : "text-muted-foreground/40"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Separator */}
        <div className="mx-4 my-3 h-px bg-gradient-to-r from-border via-border to-transparent" />

        {/* Answer Section */}
        {selectedQA && (
          <div className="px-4 pb-5 space-y-4">
            {/* Chat bubble answer */}
            <Card size="sm" className="border-blue-100/80 bg-gradient-to-br from-blue-50/60 to-white shadow-sm">
              <CardContent className="text-sm leading-relaxed whitespace-pre-line [&_strong]:font-semibold [&_strong]:text-blue-700">
                {selectedQA.answer}
              </CardContent>
            </Card>

            {/* Chart */}
            {selectedQA.chartType &&
              selectedQA.chartData &&
              selectedQA.chartData.length > 0 && (
                <Card size="sm" className="shadow-sm">
                  <CardContent className="pt-2 pb-1">
                    <ChartRenderer
                      type={selectedQA.chartType}
                      data={selectedQA.chartData as Record<string, unknown>[]}
                    />
                  </CardContent>
                </Card>
              )}
          </div>
        )}
      </div>
    </div>
  );
}

/* Chart sub-component */
function ChartRenderer({
  type,
  data,
}: {
  type: string;
  data: Record<string, unknown>[];
}) {
  if (data.length === 0) return null;

  // Determine category axis key and numeric value keys
  const firstItem = data[0];
  const categoryKey =
    "name" in firstItem
      ? "name"
      : "label" in firstItem
        ? "label"
        : Object.keys(firstItem)[0];
  const valueKeys = Object.keys(firstItem).filter(
    (k) => k !== categoryKey && typeof firstItem[k] === "number"
  );

  switch (type) {
    case "bar":
      return (
        <div className="w-full">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={data}
              margin={{ top: 4, right: 4, left: -12, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey={categoryKey}
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={{ stroke: "#e2e8f0" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  fontSize: "12px",
                }}
              />
              {valueKeys.map((key, i) => (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={CHART_COLORS[i % CHART_COLORS.length]}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      );

    case "line":
      return (
        <div className="w-full">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart
              data={data}
              margin={{ top: 4, right: 4, left: -12, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey={categoryKey}
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={{ stroke: "#e2e8f0" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  fontSize: "12px",
                }}
              />
              {valueKeys.map((key, i) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={CHART_COLORS[i % CHART_COLORS.length]}
                  strokeWidth={2}
                  dot={{ r: 3, fill: CHART_COLORS[i % CHART_COLORS.length], strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      );

    case "pie":
      return (
        <div className="w-full">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data}
                dataKey={valueKeys[0] ?? ""}
                nameKey={categoryKey}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={3}
                label={({ name, percent }: { name?: string; percent?: number }) =>
                  `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                labelLine={{
                  stroke: "#94a3b8",
                  strokeWidth: 1,
                }}
              >
                {data.map((_, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={CHART_COLORS[i % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      );

    default:
      return null;
  }
}
