"use client"

import { ProductsClient } from "@/components/dashboard/products-client"
import { createClient } from "@/lib/supabase/client"
import useSWR from "swr"
import { Loader2 } from "lucide-react"

async function fetchData() {
  const supabase = createClient()
  const [productsRes, categoriesRes] = await Promise.all([
    supabase
      .from("products")
      .select("*, categories(name)")
      .order("created_at", { ascending: false }),
    supabase.from("categories").select("*").order("name"),
  ])
  return {
    products: productsRes.data ?? [],
    categories: categoriesRes.data ?? [],
  }
}

export default function ProductsPage() {
  const { data, isLoading } = useSWR("dashboard-products", fetchData)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <ProductsClient
      products={data?.products || []}
      categories={data?.categories || []}
    />
  )
}
