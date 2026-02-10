"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Database } from "lucide-react"
import { toast } from "sonner"

export function SeedButton() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSeed() {
    setLoading(true)
    try {
      const res = await fetch("/api/seed", { method: "POST" })
      const data = await res.json()
      if (res.ok) {
        toast.success(data.message)
        router.refresh()
      } else {
        toast.error(data.error || "Xatolik yuz berdi")
      }
    } catch {
      toast.error("Tarmoq xatoligi")
    }
    setLoading(false)
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleSeed}
      disabled={loading}
      className="gap-2 bg-transparent"
    >
      <Database className="h-4 w-4" />
      {loading ? "Yuklanmoqda..." : "Namuna ma'lumotlar qo'shish"}
    </Button>
  )
}
