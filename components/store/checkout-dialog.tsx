"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/format"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { CheckCircle2, Loader2 } from "lucide-react"

interface CheckoutDialogProps {
  open: boolean
  onClose: () => void
}

export function CheckoutDialog({ open, onClose }: CheckoutDialogProps) {
  const { items, totalPrice, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Ism va telefon raqam kiritish shart")
      return
    }

    setLoading(true)
    try {
      const supabase = createClient()

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          customer_name: form.name.trim(),
          customer_phone: form.phone.trim(),
          customer_address: form.address.trim() || null,
          status: "pending",
          total: totalPrice,
        })
        .select("id")
        .single()

      if (orderError) throw orderError

      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price: item.price,
      }))

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems)
      if (itemsError) throw itemsError

      setSuccess(true)
      clearCart()
      setForm({ name: "", phone: "", address: "" })
    } catch (err) {
      console.error(err)
      toast.error("Buyurtma berishda xatolik yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setSuccess(false)
    onClose()
  }

  if (success) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="text-xl">Buyurtma qabul qilindi!</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Buyurtmangiz muvaffaqiyatli ro{"'"}yxatga olindi. Tez orada siz bilan bog{"'"}lanamiz.
            </DialogDescription>
            <Button onClick={handleClose} className="mt-2">
              Davom etish
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Buyurtma berish</DialogTitle>
          <DialogDescription>
            Ma{"'"}lumotlaringizni kiriting va biz buyurtmangizni tayyorlaymiz
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Ismingiz *</Label>
            <Input
              id="name"
              placeholder="To'liq ismingiz"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="phone">Telefon raqam *</Label>
            <Input
              id="phone"
              placeholder="+998 90 123 45 67"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="address">Manzil</Label>
            <Textarea
              id="address"
              placeholder="Yetkazib berish manzili"
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
              rows={3}
            />
          </div>

          <div className="rounded-xl border border-border p-4">
            <div className="flex flex-col gap-2">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.name} x{item.quantity}
                  </span>
                  <span className="font-medium text-foreground">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
                <span className="font-semibold text-foreground">Jami:</span>
                <span className="text-lg font-bold text-primary">{formatPrice(totalPrice)}</span>
              </div>
            </div>
          </div>

          <Button type="submit" size="lg" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Yuborilmoqda...
              </>
            ) : (
              "Buyurtmani tasdiqlash"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
