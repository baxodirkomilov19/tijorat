import { createClient } from "@/lib/supabase/server"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentOrders } from "@/components/dashboard/recent-orders"
import { SalesChart } from "@/components/dashboard/sales-chart"
import { SeedButton } from "@/components/dashboard/seed-button"

export default async function DashboardPage() {
  const supabase = await createClient()

  const [productsRes, ordersRes, categoriesRes] = await Promise.all([
    supabase
      .from("products")
      .select("*", { count: "exact" }),
    supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase.from("categories").select("*", { count: "exact" }),
  ])

  const products = productsRes.data || []
  const orders = ordersRes.data || []
  const totalProducts = productsRes.count || 0
  const totalCategories = categoriesRes.count || 0
  const totalOrders = orders.length
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.total), 0)

  const pendingOrders = orders.filter((o) => o.status === "pending").length
  const completedOrders = orders.filter((o) => o.status === "delivered").length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Bosh sahifa
          </h1>
          <p className="text-muted-foreground mt-1">
            Savdo-sotiq ko{"'"}rsatkichlaringiz umumiy ko{"'"}rinishi
          </p>
        </div>
        <SeedButton />
      </div>

      <DashboardStats
        totalProducts={totalProducts}
        totalOrders={totalOrders}
        totalRevenue={totalRevenue}
        totalCategories={totalCategories}
        pendingOrders={pendingOrders}
        completedOrders={completedOrders}
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <SalesChart orders={orders} />
        </div>
        <div className="lg:col-span-2">
          <RecentOrders orders={orders.slice(0, 5)} />
        </div>
      </div>
    </div>
  )
}
