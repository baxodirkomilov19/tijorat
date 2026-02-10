import Link from "next/link"
import { ShoppingBag } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold">Tijorat</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">
              Imkoniyatlar
            </a>
            <a href="#stats" className="hover:text-foreground transition-colors">
              Statistika
            </a>
            <Link href="/auth/login" className="hover:text-foreground transition-colors">
              Kirish
            </Link>
          </nav>
          <p className="text-sm text-muted-foreground">
            2026 Tijorat. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  )
}
