"use client"

import React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Pencil, Trash2, Tag } from "lucide-react"
import { toast } from "sonner"
import { mutate } from "swr"

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  created_at: string
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim() || `cat-${Date.now()}`
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "—"
  return dateStr.substring(0, 10)
}

export function CategoriesClient({
  categories: initialCategories,
}: {
  categories: Category[]
}) {
  const [categories, setCategories] = useState(initialCategories)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editCategory, setEditCategory] = useState<Category | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const name = form.get("name") as string
    const description = form.get("description") as string

    const supabase = createClient()

    if (editCategory) {
      const { error } = await supabase
        .from("categories")
        .update({ name, description, slug: generateSlug(name) })
        .eq("id", editCategory.id)
      if (error) {
        toast.error("Xatolik: " + error.message)
      } else {
        toast.success("Kategoriya yangilandi")
      }
    } else {
      const slug = generateSlug(name)
      const { error } = await supabase.from("categories").insert({ name, description, slug })
      if (error) {
        toast.error("Xatolik: " + error.message)
      } else {
        toast.success("Kategoriya qo'shildi")
      }
    }

    setLoading(false)
    setDialogOpen(false)
    setEditCategory(null)

    // Re-fetch data
    const { data } = await supabase
      .from("categories")
      .select("*")
      .order("created_at", { ascending: false })
    if (data) setCategories(data)
    mutate("dashboard-categories")
  }

  async function handleDelete(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from("categories").delete().eq("id", id)
    if (error) {
      toast.error("Xatolik: " + error.message)
    } else {
      toast.success("Kategoriya o'chirildi")
      setCategories(categories.filter((c) => c.id !== id))
      mutate("dashboard-categories")
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Kategoriyalar
          </h1>
          <p className="text-muted-foreground mt-1">
            Mahsulot kategoriyalarini boshqaring
          </p>
        </div>
        <Dialog
          open={dialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open)
            if (!open) setEditCategory(null)
          }}
        >
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Yangi kategoriya
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editCategory
                  ? "Kategoriyani tahrirlash"
                  : "Yangi kategoriya qo'shish"}
              </DialogTitle>
              <DialogDescription>
                {editCategory
                  ? "Kategoriya ma'lumotlarini o'zgartiring"
                  : "Yangi kategoriya ma'lumotlarini kiriting"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Nomi</Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={editCategory?.name}
                  placeholder="Kategoriya nomi"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Tavsif</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={editCategory?.description || ""}
                  placeholder="Kategoriya haqida..."
                  rows={3}
                />
              </div>
              <Button type="submit" disabled={loading} className="mt-2">
                {loading
                  ? "Saqlanmoqda..."
                  : editCategory
                    ? "Yangilash"
                    : "Qo'shish"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-border/50">
        <CardContent className="p-0">
          {categories.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
                <Tag className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold">Kategoriyalar topilmadi</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Yangi kategoriya qo{"'"}shish uchun yuqoridagi tugmani bosing
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nomi</TableHead>
                    <TableHead className="hidden sm:table-cell">Tavsif</TableHead>
                    <TableHead className="hidden sm:table-cell">Yaratilgan sana</TableHead>
                    <TableHead className="text-right">Amallar</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">
                        {category.name}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm max-w-[300px] truncate hidden sm:table-cell">
                        {category.description || "—"}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground hidden sm:table-cell" suppressHydrationWarning>
                        {formatDate(category.created_at)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => {
                              setEditCategory(category)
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
                            onClick={() => handleDelete(category.id)}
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
