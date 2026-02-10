"use client"

import { CategoriesClient } from "@/components/dashboard/categories-client"
import { createClient } from "@/lib/supabase/client"
import useSWR from "swr"
import { Loader2 } from "lucide-react"

async function fetchCategories() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("created_at", { ascending: false })
  if (error) throw error
  return data ?? []
}

export default function CategoriesPage() {
  const { data: categories, isLoading } = useSWR("dashboard-categories", fetchCategories)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return <CategoriesClient categories={categories || []} />
}
