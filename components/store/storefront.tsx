"use client"

import { useState, useRef, useMemo } from "react"
import useSWR from "swr"
import { createClient } from "@/lib/supabase/client"
import { CartProvider } from "@/lib/cart-context"
import { StoreNavbar } from "./store-navbar"
import { StoreHero } from "./store-hero"
import { CategoryCard } from "./category-card"
import { ProductCard } from "./product-card"
import { CartDrawer } from "./cart-drawer"
import { CheckoutDialog } from "./checkout-dialog"
import { StoreFooter } from "./store-footer"
import { Loader2 } from "lucide-react"

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
}

interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
  category_id: string | null
  stock: number
  is_active: boolean
}

const supabase = createClient()

async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name")
  if (error) throw error
  return data ?? []
}

async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
  if (error) throw error
  return data ?? []
}

function StorefrontInner() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const productsRef = useRef<HTMLDivElement>(null)

  const { data: categories = [], isLoading: catLoading } = useSWR("categories", fetchCategories)
  const { data: products = [], isLoading: prodLoading } = useSWR("products", fetchProducts)

  const filteredProducts = useMemo(() => {
    let result = products
    if (activeCategory) {
      const cat = categories.find((c) => c.slug === activeCategory)
      if (cat) {
        result = result.filter((p) => p.category_id === cat.id)
      }
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q))
      )
    }
    return result
  }, [products, categories, activeCategory, searchQuery])

  const handleCategoryClick = (slug: string) => {
    setActiveCategory((prev) => (prev === slug ? null : slug))
    setSearchQuery("")
  }

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const isLoading = catLoading || prodLoading

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <StoreNavbar onCartOpen={() => setCartOpen(true)} onSearch={setSearchQuery} />

      <StoreHero onScrollToProducts={scrollToProducts} />

      <main className="flex-1">
        {/* Categories Section */}
        <section className="py-10 sm:py-14" ref={productsRef}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl text-balance">Kategoriyalar</h2>
              <p className="mt-1 text-sm text-muted-foreground">O{"'"}zingizga kerakli bo{"'"}limni tanlang</p>
            </div>

            {catLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:gap-4">
                {categories.map((cat) => (
                  <CategoryCard
                    key={cat.id}
                    name={cat.name}
                    slug={cat.slug}
                    image_url={cat.image_url}
                    description={cat.description}
                    isActive={activeCategory === cat.slug}
                    onClick={handleCategoryClick}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Products Section */}
        <section className="pb-16 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground sm:text-3xl text-balance">
                  {activeCategory
                    ? categories.find((c) => c.slug === activeCategory)?.name ?? "Mahsulotlar"
                    : "Barcha mahsulotlar"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {filteredProducts.length} ta mahsulot topildi
                </p>
              </div>
              {activeCategory && (
                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Barchasini ko{"'"}rish
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <p className="text-lg font-medium">Mahsulot topilmadi</p>
                <p className="text-sm mt-1">Boshqa kategoriyani tanlang yoki qidiruvni o{"'"}zgartiring</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image_url={product.image_url}
                    description={product.description}
                    stock={product.stock}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <StoreFooter />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false)
          setCheckoutOpen(true)
        }}
      />
      <CheckoutDialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  )
}

export function Storefront() {
  return (
    <CartProvider>
      <StorefrontInner />
    </CartProvider>
  )
}
