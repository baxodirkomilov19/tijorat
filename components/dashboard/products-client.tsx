"use client"

import React from "react"

import { useState } from "react"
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
import { Textarea } from "@/components/ui/textarea"
import { Plus, Search, Pencil, Trash2, Package } from "lucide-react"
import { toast } from "sonner"
import { mutate } from "swr"

interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  stock: number
  image_url: string | null
  category_id: string | null
  is_active: boolean
  created_at: string
  categories?: { name: string } | null
}

interface Category {
  id: string
  name: string
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim() || `prod-${Date.now()}`
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm"
}

export function ProductsClient({
  products: initialProducts,
  categories,
}: {
  products: Product[]
  categories: Category[]
}) {
  const [products, setProducts] = useState(initialProducts)
  const [search, setSearch] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase())
  )

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const name = form.get("name") as string

    const data = {
      name,
      slug: generateSlug(name) + "-" + Date.now().toString(36),
      description: form.get("description") as string,
      price: Number(form.get("price")),
      stock: Number(form.get("stock")),
      category_id: (form.get("category_id") as string) || null,
      is_active: true,
    }

    const supabase = createClient()

    if (editProduct) {
      const { error } = await supabase
        .from("products")
        .update({ ...data, slug: editProduct.slug })
        .eq("id", editProduct.id)
      if (error) {
        toast.error("Xatolik: " + error.message)
      } else {
        toast.success("Mahsulot yangilandi")
      }
    } else {
      const { error } = await supabase.from("products").insert(data)
      if (error) {
        toast.error("Xatolik: " + error.message)
      } else {
        toast.success("Mahsulot qo'shildi")
      }
    }

    setLoading(false)
    setDialogOpen(false)
    setEditProduct(null)

    // Re-fetch
    const { data: freshProducts } = await supabase
      .from("products")
      .select("*, categories(name)")
      .order("created_at", { ascending: false })
    if (freshProducts) setProducts(freshProducts)
    mutate("dashboard-products")
  }

  async function handleDelete(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from("products").delete().eq("id", id)
    if (error) {
      toast.error("Xatolik: " + error.message)
    } else {
      toast.success("Mahsulot o'chirildi")
      setProducts(products.filter((p) => p.id !== id))
      mutate("dashboard-products")
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Mahsulotlar
          </h1>
          <p className="text-muted-foreground mt-1">
            Barcha mahsulotlaringizni boshqaring
          </p>
        </div>
        <Dialog
          open={dialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open)
            if (!open) setEditProduct(null)
          }}
        >
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Yangi mahsulot
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editProduct ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}
              </DialogTitle>
              <DialogDescription>
                {editProduct
                  ? "Mahsulot ma'lumotlarini o'zgartiring"
                  : "Yangi mahsulot ma'lumotlarini kiriting"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Nomi</Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={editProduct?.name}
                  placeholder="Mahsulot nomi"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Tavsif</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={editProduct?.description}
                  placeholder="Mahsulot haqida qisqacha..."
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="price">{"Narxi (so'm)"}</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    defaultValue={editProduct?.price}
                    placeholder="0"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="stock">Zaxira</Label>
                  <Input
                    id="stock"
                    name="stock"
                    type="number"
                    defaultValue={editProduct?.stock}
                    placeholder="0"
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Kategoriya</Label>
                <Select
                  name="category_id"
                  defaultValue={editProduct?.category_id || undefined}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Kategoriya tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" disabled={loading} className="mt-2">
                {loading
                  ? "Saqlanmoqda..."
                  : editProduct
                    ? "Yangilash"
                    : "Qo'shish"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Mahsulot qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Card className="border-border/50">
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold">Mahsulotlar topilmadi</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Yangi mahsulot qo{"'"}shish uchun yuqoridagi tugmani bosing
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nomi</TableHead>
                    <TableHead className="hidden sm:table-cell">Kategoriya</TableHead>
                    <TableHead className="text-right">Narxi</TableHead>
                    <TableHead className="text-right hidden sm:table-cell">Zaxira</TableHead>
                    <TableHead className="hidden sm:table-cell">Holat</TableHead>
                    <TableHead className="text-right">Amallar</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{product.name}</div>
                          {product.description && (
                            <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                              {product.description}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {product.categories?.name ? (
                          <Badge variant="secondary" className="text-xs">
                            {product.categories.name}
                          </Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatPrice(Number(product.price))}
                      </TableCell>
                      <TableCell className="text-right hidden sm:table-cell">
                        <span
                          className={
                            product.stock <= 5
                              ? "text-destructive font-medium"
                              : ""
                          }
                        >
                          {product.stock}
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge
                          variant={product.is_active ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {product.is_active ? "Faol" : "Nofaol"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => {
                              setEditProduct(product)
                              setDialogOpen(true)
                            }}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span className="sr-only">Tahrirlash</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => handleDelete(product.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span className="sr-only">{"O'chirish"}</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
