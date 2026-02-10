"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Sparkles, Truck, Shield, Clock } from "lucide-react"
import Image from "next/image"

interface StoreHeroProps {
  onScrollToProducts: () => void
}

export function StoreHero({ onScrollToProducts }: StoreHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background image - fully visible */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.jpg"
          alt="Tijorat savdo platformasi"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center py-16 sm:py-24 lg:py-32">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 mb-6 border border-white/20">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span className="text-sm font-medium text-white">
              Yangi mahsulotlar har kuni
            </span>
          </div>

          <h1 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-lg">
            O{"'"}zbekistonning eng yaxshi{" "}
            <br className="hidden sm:block" />
            savdo platformasi
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm text-white/85 sm:text-base md:text-lg leading-relaxed drop-shadow">
            Sifatli mahsulotlar, qulay narxlar va tezkor yetkazib berish.
            <br className="hidden sm:block" />
            Hoziroq xarid qiling!
          </p>

          <Button
            onClick={onScrollToProducts}
            size="lg"
            className="mt-6 sm:mt-8 gap-2 bg-white text-gray-900 hover:bg-white/90 font-semibold shadow-lg"
          >
            Mahsulotlarni ko{"'"}rish
            <ArrowDown className="h-4 w-4" />
          </Button>

          <div className="mt-10 sm:mt-14 grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20">
                <Truck className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-white/90">
                Tezkor yetkazish
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-white/90">
                Ishonchli sifat
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-white/90">
                24/7 qo{"'"}llab-quvvatlash
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
