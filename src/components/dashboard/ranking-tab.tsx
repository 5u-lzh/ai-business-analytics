"use client"

import { mockData } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Trophy, TrendingUp, Store } from "lucide-react"
import { cn } from "@/lib/utils"

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("zh-CN").format(value)
}

export function RankingTab() {
  const { products, competitorData } = mockData

  // Sort products by sales descending for ranking
  const rankedProducts = [...products].sort((a, b) => b.sales - a.sales)

  return (
    <div className="flex flex-col gap-6">
      {/* 商品排行 */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Trophy className="size-5 text-amber-500" />
            <CardTitle>商品排行</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0 sm:px-4 sm:pb-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12 text-center">排行</TableHead>
                  <TableHead>商品名称</TableHead>
                  <TableHead className="hidden sm:table-cell">分类</TableHead>
                  <TableHead className="text-right">销量</TableHead>
                  <TableHead className="hidden text-right md:table-cell">
                    销售额
                  </TableHead>
                  <TableHead className="hidden text-right md:table-cell">
                    利润
                  </TableHead>
                  <TableHead className="w-16 text-center">评分</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rankedProducts.map((product, index) => {
                  const rank = index + 1
                  const isTop3 = rank <= 3

                  return (
                    <TableRow key={product.id}>
                      {/* 排行 */}
                      <TableCell className="text-center">
                        {isTop3 ? (
                          <span
                            className={cn(
                              "inline-flex size-6 items-center justify-center rounded-full text-xs font-bold text-white",
                              rank === 1 && "bg-amber-500",
                              rank === 2 && "bg-slate-400",
                              rank === 3 && "bg-amber-700",
                            )}
                          >
                            {rank}
                          </span>
                        ) : (
                          <span className="text-muted-foreground text-xs">
                            {rank}
                          </span>
                        )}
                      </TableCell>

                      {/* 商品名称 */}
                      <TableCell className="max-w-[160px] truncate font-medium">
                        {product.name}
                      </TableCell>

                      {/* 分类 */}
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                      </TableCell>

                      {/* 销量 */}
                      <TableCell className="text-right">
                        <span className="font-semibold tabular-nums">
                          {formatNumber(product.sales)}
                        </span>
                      </TableCell>

                      {/* 销售额 */}
                      <TableCell className="hidden text-right tabular-nums md:table-cell">
                        {formatCurrency(product.revenue)}
                      </TableCell>

                      {/* 利润 */}
                      <TableCell className="hidden text-right tabular-nums md:table-cell">
                        {formatCurrency(product.profit)}
                      </TableCell>

                      {/* 评分 */}
                      <TableCell className="text-center">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium",
                            product.rating >= 4.7
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : product.rating >= 4.3
                                ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
                          )}
                        >
                          <TrendingUp className="size-3" />
                          {product.rating}
                        </span>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* 同行对比 */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Store className="size-5 text-blue-500" />
            <CardTitle>同行对比</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0 sm:px-4 sm:pb-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>竞品店铺</TableHead>
                  <TableHead>商品名称</TableHead>
                  <TableHead className="text-right">我方价格</TableHead>
                  <TableHead className="text-right">竞品价格</TableHead>
                  <TableHead className="hidden text-right md:table-cell">
                    市场均价
                  </TableHead>
                  <TableHead className="text-right">我方销量</TableHead>
                  <TableHead className="hidden text-right sm:table-cell">
                    竞品销量
                  </TableHead>
                  <TableHead className="text-center">市场份额</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {competitorData.map((item) => {
                  const isLeading = item.marketShare >= 20

                  return (
                    <TableRow
                      key={item.productName}
                      className={cn(
                        "transition-colors",
                        "bg-blue-50/60 hover:bg-blue-50 dark:bg-blue-950/20 dark:hover:bg-blue-950/30",
                      )}
                    >
                      {/* 竞品店铺 */}
                      <TableCell className="max-w-[100px] truncate">
                        <span className="font-medium">{item.competitorName}</span>
                      </TableCell>
                      {/* 商品名称 */}
                      <TableCell className="max-w-[120px] truncate font-medium">
                        {item.productName}
                      </TableCell>

                      {/* 我方价格 */}
                      <TableCell className="text-right tabular-nums">
                        <span className="font-semibold text-green-600 dark:text-green-400">
                          {formatCurrency(item.ourPrice)}
                        </span>
                      </TableCell>

                      {/* 竞品价格 */}
                      <TableCell className="text-right tabular-nums">
                        {formatCurrency(item.competitorPrice)}
                      </TableCell>

                      {/* 市场均价 */}
                      <TableCell className="hidden text-right tabular-nums md:table-cell">
                        {formatCurrency(item.avgMarketPrice)}
                      </TableCell>

                      {/* 我方销量 */}
                      <TableCell className="text-right tabular-nums">
                        <span className="font-semibold">
                          {formatNumber(item.ourSales)}
                        </span>
                      </TableCell>

                      {/* 竞品销量 */}
                      <TableCell className="hidden text-right tabular-nums sm:table-cell">
                        {formatNumber(item.competitorSales)}
                      </TableCell>

                      {/* 市场份额 */}
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <span className="tabular-nums">
                            {item.marketShare}%
                          </span>
                          {isLeading && (
                            <Badge
                              variant="default"
                              className="bg-green-600 text-white hover:bg-green-600"
                            >
                              领先
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
