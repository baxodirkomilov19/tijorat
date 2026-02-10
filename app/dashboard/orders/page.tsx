"use client"

import { OrdersClient } from "@/components/dashboard/orders-client"
import { createClient } from "@/lib/supabase/client"
import useSWR from "swr"
import { Loader2 } from "lucide-react"

async function fetchData() {
  const supabase = createClient()
  const [ordersRes, productsRes] = await Promise.all([
    supabase
      .from("orders")
      .select("*, order_items(*)")
      .order("created_at", { ascending: false }),
    supabase
      .from("products")
      .select("id, name, price")
      .order("name"),
  ])
  return {
    orders: ordersRes.data ?? [],
    products: productsRes.data ?? [],
  }
}

export default function OrdersPage() {
  const { data, isLoading } = useSWR("dashboard-orders", fetchData)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <OrdersClient
      orders={data?.orders || []}
      products={data?.products || []}
    />
  )
}
