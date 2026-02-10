import { ShoppingBag, Phone, MapPin, Mail } from "lucide-react"
import Link from "next/link"

export function StoreFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-card-foreground tracking-tight">Tijorat</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              O{"'"}zbekistonning ishonchli savdo platformasi. Sifat va qulay narxlar kafolati.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-card-foreground">Sahifalar</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Bosh sahifa
              </Link>
              <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Boshqaruv
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-card-foreground">Yordam</h4>
            <nav className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Buyurtma berish</span>
              <span className="text-sm text-muted-foreground">Yetkazib berish</span>
              <span className="text-sm text-muted-foreground">Qaytarish</span>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-card-foreground">Bog{"'"}lanish</h4>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+998 90 123 45 67</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@tijorat.uz</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Toshkent, O{"'"}zbekiston</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            &copy; 2026 Tijorat. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  )
}
