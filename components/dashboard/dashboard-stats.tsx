import { Card, CardContent } from "@/components/ui/card"
import { Package, ClipboardList, TrendingUp, Tag, Clock, CheckCircle } from "lucide-react"

function formatPrice(amount: number) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm"
}

export function DashboardStats({
  totalProducts,
  totalOrders,
  totalRevenue,
  totalCategories,
  pendingOrders,
  completedOrders,
}: {
  totalProducts: number
  totalOrders: number
  totalRevenue: number
  totalCategories: number
  pendingOrders: number
  completedOrders: number
}) {
  const stats = [
    {
      label: "Jami daromad",
      value: formatPrice(totalRevenue),
      icon: TrendingUp,
      color: "text-primary bg-primary/10",
    },
    {
      label: "Mahsulotlar",
      value: totalProducts.toString(),
      icon: Package,
      color: "text-chart-2 bg-chart-2/10",
    },
    {
      label: "Buyurtmalar",
      value: totalOrders.toString(),
      icon: ClipboardList,
      color: "text-chart-3 bg-chart-3/10",
    },
    {
      label: "Kategoriyalar",
      value: totalCategories.toString(),
      icon: Tag,
      color: "text-chart-4 bg-chart-4/10",
    },
    {
      label: "Kutilmoqda",
      value: pendingOrders.toString(),
      icon: Clock,
      color: "text-chart-5 bg-chart-5/10",
    },
    {
      label: "Yetkazildi",
      value: completedOrders.toString(),
      icon: CheckCircle,
      color: "text-primary bg-primary/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
              >
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground truncate">{stat.label}</p>
                <p className="text-lg font-bold truncate">{stat.value}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
