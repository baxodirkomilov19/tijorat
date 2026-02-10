"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Menu, X } from "lucide-react"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">Tijorat</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Imkoniyatlar
          </a>
          <a href="#stats" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Statistika
          </a>
          <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Fikrlar
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/auth/login">Kirish</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/auth/sign-up">Boshlash</Link>
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menyu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/40 bg-background p-4">
          <nav className="flex flex-col gap-3">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground py-2" onClick={() => setOpen(false)}>
              Imkoniyatlar
            </a>
            <a href="#stats" className="text-sm text-muted-foreground hover:text-foreground py-2" onClick={() => setOpen(false)}>
              Statistika
            </a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground py-2" onClick={() => setOpen(false)}>
              Fikrlar
            </a>
            <div className="flex flex-col gap-2 pt-2 border-t border-border/40">
              <Button variant="outline" asChild>
                <Link href="/auth/login">Kirish</Link>
              </Button>
              <Button asChild>
                <Link href="/auth/sign-up">Boshlash</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
