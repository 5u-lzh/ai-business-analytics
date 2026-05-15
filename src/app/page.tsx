"use client";

import Link from "next/link";
import {
  BarChart3,
  TrendingUp,
  MessageSquareText,
  FileText,
  ArrowRight,
  Store,
  Upload,
  PlayCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: BarChart3,
    title: "经营看板",
    description: "实时掌握店铺核心指标，GMV、订单量、客单价一目了然，趋势变化尽在掌握",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: TrendingUp,
    title: "营销活动分析",
    description: "追踪每一场活动效果，活动前后数据对比，科学评估 ROI",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: MessageSquareText,
    title: "AI 问数",
    description: "用自然语言提问，AI 智能回答并生成图表，数据洞察从未如此简单",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: FileText,
    title: "经营周报",
    description: "自动生成周度经营报告，亮点与风险预警，助力高效决策",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Store className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">AI 经营分析</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              用 AI 驱动
              <span className="text-blue-600"> 经营决策</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              上传你的经营数据，AI 自动分析生成可视化看板、营销活动评估、经营周报。
              让数据说话，助你做出更明智的商业决策。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/import">
                <Button size="lg" className="gap-2 text-base h-12 px-8 w-full sm:w-auto">
                  <Upload className="w-4 h-4" />
                  上传我的数据
                </Button>
              </Link>
              <Link href="/dashboard?demo=true">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 text-base h-12 px-8 w-full sm:w-auto"
                >
                  <PlayCircle className="w-4 h-4" />
                  体验示例数据
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">核心功能</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              一站式商家数据分析平台，覆盖经营全链路分析需求
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-xl border bg-card hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-lg ${f.bg} ${f.color} flex items-center justify-center mb-4`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">三步上手</h2>
            <p className="text-muted-foreground">简单三步，开启智能数据分析之旅</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "上传数据", desc: "上传 Excel 或 CSV 格式的经营数据，或使用示例数据体验" },
              { step: "02", title: "AI 自动分析", desc: "系统自动识别数据维度，生成可视化看板和分析报告" },
              { step: "03", title: "洞察决策", desc: "查看分析结果，AI 问答获取深度洞察，驱动业务增长" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">立即开始分析你的经营数据</h2>
          <p className="text-blue-100 mb-8">无需注册，上传数据即可体验 AI 驱动的智能分析</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/import">
              <Button size="lg" variant="secondary" className="gap-2 text-base h-12 px-8">
                <Upload className="w-4 h-4" />
                上传我的数据
              </Button>
            </Link>
            <Link href="/dashboard?demo=true">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base h-12 px-8 border-white/30 text-white hover:text-white hover:bg-white/10"
              >
                体验示例数据
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          AI 经营分析 — 智能商家数据分析平台
        </div>
      </footer>
    </div>
  );
}
