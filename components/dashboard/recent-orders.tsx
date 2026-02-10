import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Order {
  id: string
  customer_name: string
  total: number
  status: string
  created_at: string
}

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "Kutilmoqda", variant: "secondary" },
  confirmed: { label: "Tasdiqlangan", variant: "default" },
  delivering: { label: "Yetkazilmoqda", variant: "outline" },
  delivered: { label: "Yetkazildi", variant: "default" },
  cancelled: { label: "Bekor qilindi", variant: "destructive" },
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm"
}

export function RecentOrders({ orders }: { orders: Order[] }) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">So{"'"}nggi buyurtmalar</CardTitle>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <div className="flex h-[300px] items-center justify-center text-muted-foreground text-sm">
            Hali buyurtmalar mavjud emas
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => {
              const status = statusMap[order.status] || {
                label: order.status,
                variant: "secondary" as const,
              }
              return (
                <div
                  key={order.id}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">
                      {order.customer_name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.created_at
                        ? order.created_at.slice(0, 10)
                        : "—"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge variant={status.variant} className="text-xs">
                      {status.label}
                    </Badge>
                    <span className="text-sm font-semibold whitespace-nowrap">
                      {formatPrice(Number(order.total))}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
