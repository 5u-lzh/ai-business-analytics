"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Upload,
  FileSpreadsheet,
  PlayCircle,
  Store,
  ArrowLeft,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ImportPage() {
  const router = useRouter();
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [done, setDone] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f && (f.name.endsWith(".xlsx") || f.name.endsWith(".xls") || f.name.endsWith(".csv"))) {
      setFile(f);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  }, []);

  const handleImport = async () => {
    if (!file) return;
    setImporting(true);
    // Simulate import
    await new Promise((r) => setTimeout(r, 1500));
    setImporting(false);
    setDone(true);
    setTimeout(() => router.push("/dashboard"), 800);
  };

  const useDemo = () => {
    router.push("/dashboard?demo=true");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Store className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">AI 经营分析</span>
          </Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-16">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-3">导入经营数据</h1>
          <p className="text-muted-foreground">
            支持 Excel (.xlsx / .xls) 或 CSV 格式，数据仅保存在本地浏览器中
          </p>
        </div>

        {done ? (
          /* Success */
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-semibold mb-2">数据导入成功！</h2>
            <p className="text-muted-foreground">即将跳转至经营看板...</p>
          </div>
        ) : (
          <>
            {/* Upload area */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer
                ${dragOver ? "border-blue-400 bg-blue-50" : "border-gray-300 hover:border-blue-300 hover:bg-blue-50/50"}
              `}
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <input
                id="file-input"
                type="file"
                accept=".xlsx,.xls,.csv"
                className="hidden"
                onChange={handleFileSelect}
              />
              {file ? (
                <div className="flex items-center justify-center gap-3">
                  <FileSpreadsheet className="w-8 h-8 text-blue-600" />
                  <div className="text-left">
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="font-medium mb-1">
                    拖拽文件到此处，或点击选择文件
                  </p>
                  <p className="text-sm text-muted-foreground">
                    支持 .xlsx / .xls / .csv 格式
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="flex-1 gap-2"
                disabled={!file || importing}
                onClick={handleImport}
              >
                {importing ? (
                  <>导入中...</>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    导入并分析
                  </>
                )}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 gap-2"
                onClick={useDemo}
              >
                <PlayCircle className="w-4 h-4" />
                使用示例数据体验
              </Button>
            </div>

            {/* Data format hint */}
            <div className="mt-12 bg-white rounded-lg border p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                数据格式要求
              </h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• 数据需包含表头（列名），如：商品名称、销量、销售额等</li>
                <li>• 日期格式建议为 YYYY-MM-DD，如：2026-05-15</li>
                <li>• 数字列请勿包含货币符号或千分位逗号</li>
                <li>• 单个文件建议不超过 10MB</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
