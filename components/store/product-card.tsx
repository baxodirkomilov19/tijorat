"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Check } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/format"
import { useState } from "react"

interface ProductCardProps {
  id: string
  name: string
  price: number
  image_url: string | null
  description: string | null
  stock: number
}

export function ProductCard({ id, name, price, image_url, description, stock }: ProductCardProps) {
  const { addItem, items } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const isInCart = items.some((i) => i.id === id)

  const handleAdd = () => {
    addItem({ id, name, price, image_url })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg hover:border-primary/30">
      <div className="relative aspect-square overflow-hidden bg-muted">
        {image_url ? (
          <Image
            src={image_url || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground text-4xl font-bold">
            {name.charAt(0)}
          </div>
        )}
        {stock <= 5 && stock > 0 && (
          <div className="absolute top-3 left-3 rounded-full bg-warning px-3 py-1 text-xs font-medium text-warning-foreground">
            Faqat {stock} ta qoldi
          </div>
        )}
        {stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/60">
            <span className="rounded-full bg-background px-4 py-2 text-sm font-semibold text-foreground">
              Tugagan
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-card-foreground leading-snug line-clamp-1">{name}</h3>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-primary">{formatPrice(price)}</span>
          <Button
            size="sm"
            onClick={handleAdd}
            disabled={stock === 0}
            className="gap-1.5"
          >
            {justAdded || isInCart ? (
              <>
                <Check className="h-4 w-4" />
                <span className="hidden sm:inline">Qo{"'"}shildi</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">Savatga</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
