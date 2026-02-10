"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Search, ClipboardList } from "lucide-react"
import { toast } from "sonner"

interface OrderItem {
  id: string
  product_name: string
  quantity: number
  price: number
}

interface Order {
  id: string
  customer_name: string
  customer_phone: string
  customer_address: string
  total: number
  status: string
  created_at: string
  order_items: OrderItem[]
}

interface Product {
  id: string
  name: string
  price: number
}

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "Kutilmoqda", variant: "secondary" },
  confirmed: { label: "Tasdiqlangan", variant: "default" },
  delivering: { label: "Yetkazilmoqda", variant: "outline" },
  delivered: { label: "Yetkazildi", variant: "default" },
  cancelled: { label: "Bekor qilindi", variant: "destructive" },
}

const statusOptions = [
  { value: "pending", label: "Kutilmoqda" },
  { value: "confirmed", label: "Tasdiqlangan" },
  { value: "delivering", label: "Yetkazilmoqda" },
  { value: "delivered", label: "Yetkazildi" },
  { value: "cancelled", label: "Bekor qilindi" },
]

function formatPrice(amount: number) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm"
}

export function OrdersClient({
  orders: initialOrders,
  products,
}: {
  orders: Order[]
  products: Product[]
}) {
  const [orders, setOrders] = useState(initialOrders)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<string>("")
  const [quantity, setQuantity] = useState(1)
  const [items, setItems] = useState<{ product_id: string; product_name: string; price: number; quantity: number }[]>([])
  const router = useRouter()

  const filtered = orders.filter((o) => {
    const matchSearch = o.customer_name
      .toLowerCase()
      .includes(search.toLowerCase())
    const matchStatus =
      statusFilter === "all" ? true : o.status === statusFilter
    return matchSearch && matchStatus
  })

  function addItem() {
    const product = products.find((p) => p.id === selectedProduct)
    if (!product) return
    const existing = items.find((i) => i.product_id === product.id)
    if (existing) {
      setItems(
        items.map((i) =>
          i.product_id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      )
    } else {
      setItems([
        ...items,
        {
          product_id: product.id,
          product_name: product.name,
          price: Number(product.price),
          quantity,
        },
      ])
    }
    setSelectedProduct("")
    setQuantity(1)
  }

  const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (items.length === 0) {
      toast.error("Kamida bitta mahsulot qo'shing")
      return
    }
    setLoading(true)
    const form = new FormData(e.currentTarget)

    const supabase = createClient()

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name: form.get("customer_name") as string,
        customer_phone: form.get("customer_phone") as string,
        customer_address: form.get("customer_address") as string,
        total: totalAmount,
        status: "pending",
      })
      .select()
      .single()

    if (orderError || !order) {
      toast.error("Xatolik: " + (orderError?.message || "Noma'lum xatolik"))
      setLoading(false)
      return
    }

    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product_name,
      price: item.price,
      quantity: item.quantity,
    }))

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems)

    if (itemsError) {
      toast.error("Elementlar qo'shishda xatolik: " + itemsError.message)
    } else {
      toast.success("Buyurtma yaratildi")
    }

    setLoading(false)
    setDialogOpen(false)
    setItems([])
    router.refresh()
  }

  async function updateStatus(orderId: string, newStatus: string) {
    const supabase = createClient()
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId)

    if (error) {
      toast.error("Xatolik: " + error.message)
    } else {
      toast.success("Holat yangilandi")
      setOrders(
        orders.map((o) =>
          o.id === orderId ? { ...o, status: newStatus } : o
        )
      )
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Buyurtmalar
          </h1>
          <p className="text-muted-foreground mt-1">
            Barcha buyurtmalarni boshqaring va kuzating
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Yangi buyurtma
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Yangi buyurtma yaratish</DialogTitle>
              <DialogDescription>
                {"Buyurtma ma'lumotlarini kiriting va mahsulotlarni tanlang"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="customer_name">Mijoz ismi</Label>
                  <Input
                    id="customer_name"
                    name="customer_name"
                    placeholder="Ism Familiya"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="customer_phone">Telefon</Label>
                  <Input
                    id="customer_phone"
                    name="customer_phone"
                    placeholder="+998..."
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="customer_address">Manzil</Label>
                <Input
                  id="customer_address"
                  name="customer_address"
                  placeholder="Yetkazib berish manzili"
                />
              </div>

              <div className="border-t border-border/40 pt-4">
                <Label className="mb-2 block">Mahsulotlar</Label>
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <Select
                      value={selectedProduct}
                      onValueChange={setSelectedProduct}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Mahsulot tanlang" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.name} — {formatPrice(Number(p.price))}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-20"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={addItem}
                    disabled={!selectedProduct}
                  >
                    {"Qo'sh"}
                  </Button>
                </div>

                {items.length > 0 && (
                  <div className="mt-3 rounded-lg border border-border/40 divide-y divide-border/40">
                    {items.map((item, i) => (
                      <div
                        key={item.product_id}
                        className="flex items-center justify-between px-3 py-2 text-sm"
                      >
                        <span>
                          {item.product_name} x{item.quantity}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setItems(items.filter((_, idx) => idx !== i))
                            }
                            className="text-destructive hover:text-destructive/80 text-xs"
                          >
                            {"O'chirish"}
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center justify-between px-3 py-2 font-semibold text-sm bg-muted/50">
                      <span>Jami</span>
                      <span>{formatPrice(totalAmount)}</span>
                    </div>
                  </div>
                )}
              </div>

              <Button type="submit" disabled={loading} className="mt-2">
                {loading ? "Yaratilmoqda..." : "Buyurtma yaratish"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Mijoz nomi bo'yicha qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Holat filtri" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barchasi</SelectItem>
            {statusOptions.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="border-border/50">
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
                <ClipboardList className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold">Buyurtmalar topilmadi</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Yangi buyurtma yaratish uchun yuqoridagi tugmani bosing
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mijoz</TableHead>
                    <TableHead>Sana</TableHead>
                    <TableHead>Mahsulotlar</TableHead>
                    <TableHead className="text-right">Summa</TableHead>
                    <TableHead>Holat</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((order) => {
                    const status = statusMap[order.status] || {
                      label: order.status,
                      variant: "secondary" as const,
                    }
                    return (
                      <TableRow key={order.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {order.customer_name}
                            </div>
                            {order.customer_phone && (
                              <div className="text-xs text-muted-foreground">
                                {order.customer_phone}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {order.created_at
                            ? order.created_at.slice(0, 10)
                            : "—"}
                        </TableCell>
                        <TableCell>
                          <div className="text-xs text-muted-foreground">
                            {order.order_items?.length || 0} ta element
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatPrice(Number(order.total))}
                        </TableCell>
                        <TableCell>
                          <Select
                            value={order.status}
                            onValueChange={(val) =>
                              updateStatus(order.id, val)
                            }
                          >
                            <SelectTrigger className="w-[150px] h-8">
                              <Badge
                                variant={status.variant}
                                className="text-xs"
                              >
                                {status.label}
                              </Badge>
                            </SelectTrigger>
                            <SelectContent>
                              {statusOptions.map((s) => (
                                <SelectItem key={s.value} value={s.value}>
                                  {s.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
