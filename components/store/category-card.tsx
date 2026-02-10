"use client"

import Image from "next/image"

interface CategoryCardProps {
  name: string
  slug: string
  image_url: string | null
  description: string | null
  isActive: boolean
  onClick: (slug: string) => void
}

export function CategoryCard({ name, slug, image_url, isActive, onClick }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(slug)}
      className={`group flex flex-col items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl border-2 p-2.5 sm:p-4 transition-all hover:shadow-md ${
        isActive
          ? "border-primary bg-accent text-accent-foreground shadow-sm"
          : "border-border bg-card text-card-foreground hover:border-primary/40"
      }`}
    >
      <div className="relative h-12 w-12 sm:h-16 sm:w-16 overflow-hidden rounded-lg sm:rounded-xl">
        {image_url ? (
          <Image
            src={image_url || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform group-hover:scale-110"
            sizes="64px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground text-base sm:text-lg font-bold rounded-lg sm:rounded-xl">
            {name.charAt(0)}
          </div>
        )}
      </div>
      <span className="text-xs sm:text-sm font-medium text-center leading-tight line-clamp-2">{name}</span>
    </button>
  )
}
