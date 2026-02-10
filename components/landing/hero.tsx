import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, Package, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Yangi avlod savdo platformasi
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight">
            Biznesingizni
            <span className="text-primary"> zamonaviy </span>
            boshqaring
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
            Mahsulotlar, buyurtmalar va mijozlarni bir joydan boshqaring.
            Tijorat — O{"'"}zbekiston uchun yaratilgan savdo-sotiq platformasi.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8 text-base" asChild>
              <Link href="/auth/sign-up">
                Bepul boshlash
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-transparent" asChild>
              <Link href="/auth/login">Tizimga kirish</Link>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Package className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Mahsulot boshqaruvi</h3>
            <p className="text-sm text-muted-foreground text-center">
              Barcha mahsulotlaringizni oson boshqaring
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-2/10">
              <BarChart3 className="h-6 w-6 text-chart-2" />
            </div>
            <h3 className="font-semibold">Tahlil va hisobotlar</h3>
            <p className="text-sm text-muted-foreground text-center">
              Savdo statistikasini real vaqtda kuzating
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-3/10">
              <ShieldCheck className="h-6 w-6 text-chart-3" />
            </div>
            <h3 className="font-semibold">Xavfsiz tizim</h3>
            <p className="text-sm text-muted-foreground text-center">
              Ma{"'"}lumotlaringiz xavfsiz himoyalangan
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
