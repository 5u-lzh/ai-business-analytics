"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Store, LayoutDashboard, Megaphone, FileText, Trophy } from "lucide-react";
import { OverviewTab } from "@/components/dashboard/overview-tab";
import { MarketingTab } from "@/components/dashboard/marketing-tab";
import { WeeklyReportTab } from "@/components/dashboard/weekly-report-tab";
import { RankingTab } from "@/components/dashboard/ranking-tab";
import { AISidebar } from "@/components/dashboard/ai-sidebar";
import { mockData } from "@/lib/mock-data";

const tabs = [
  { id: "overview", label: "经营看板", icon: LayoutDashboard },
  { id: "marketing", label: "营销活动", icon: Megaphone },
  { id: "weekly", label: "经营周报", icon: FileText },
  { id: "ranking", label: "排行", icon: Trophy },
] as const;

type TabId = (typeof tabs)[number]["id"];

function DashboardContent() {
  const searchParams = useSearchParams();
  const isDemo = searchParams.get("demo") === "true";
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const { merchant } = mockData;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white border-b">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Left: Logo & Merchant */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Store className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-base hidden sm:inline">AI 经营分析</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-xs font-bold text-blue-600">
                  {merchant.name.charAt(0)}
                </span>
              </div>
              <span className="text-sm font-medium">{merchant.name}</span>
            </div>
          </div>

          {/* Center: Tab Navigation */}
          <nav className="flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${
                      activeTab === tab.id
                        ? "bg-blue-50 text-blue-700"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Demo indicator */}
          {isDemo && (
            <div className="flex items-center gap-2">
              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">
                示例数据
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex">
        {/* Tab Content */}
        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6">
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "marketing" && <MarketingTab />}
          {activeTab === "weekly" && <WeeklyReportTab />}
          {activeTab === "ranking" && <RankingTab />}
        </main>

        {/* AI Sidebar */}
        <aside className="hidden xl:block w-[380px] border-l bg-white">
          <AISidebar />
        </aside>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense>
      <DashboardContent />
    </Suspense>
  );
}
