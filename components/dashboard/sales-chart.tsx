"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface Order {
  id: string
  total: number
  created_at: string
  status: string
}

function getChartData(orders: Order[]) {
  const days = ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"]
  const data = days.map((day) => ({ name: day, savdo: 0 }))

  orders.forEach((order) => {
    if (order.status !== "cancelled") {
      const dayIndex = new Date(order.created_at).getDay()
      const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1
      if (data[adjustedIndex]) {
        data[adjustedIndex].savdo += Number(order.total)
      }
    }
  })

  return data
}

export function SalesChart({ orders }: { orders: Order[] }) {
  const data = getChartData(orders)

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Haftalik savdo</CardTitle>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <div className="flex h-[300px] items-center justify-center text-muted-foreground">
            Hali savdo ma{"'"}lumotlari mavjud emas
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(value) =>
                  value >= 1000000
                    ? `${(value / 1000000).toFixed(1)}M`
                    : value >= 1000
                      ? `${(value / 1000).toFixed(0)}K`
                      : value.toString()
                }
              />
              <Tooltip
                cursor={{ fill: "hsl(var(--muted))" }}
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.75rem",
                  fontSize: 13,
                }}
                formatter={(value: number) => [
                  new Intl.NumberFormat("uz-UZ").format(value) + " so'm",
                  "Savdo",
                ]}
              />
              <Bar
                dataKey="savdo"
                fill="hsl(var(--primary))"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
