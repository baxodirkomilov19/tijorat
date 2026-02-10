import {
  LayoutDashboard,
  PackageSearch,
  TrendingUp,
  Users,
  ClipboardList,
  Truck,
} from "lucide-react"

const features = [
  {
    icon: LayoutDashboard,
    title: "Zamonaviy boshqaruv paneli",
    description:
      "Intuitiv va chiroyli dashboard orqali barcha savdo jarayonlarini bir joydan kuzating va boshqaring.",
  },
  {
    icon: PackageSearch,
    title: "Mahsulotlar katalogi",
    description:
      "Mahsulotlarni kategoriyalar bo'yicha tartibga soling, narxlar va zaxiralarni oson yangilang.",
  },
  {
    icon: ClipboardList,
    title: "Buyurtmalar tizimi",
    description:
      "Buyurtmalarni qabul qiling, holat bo'yicha kuzating va mijozlarga tezkor xizmat ko'rsating.",
  },
  {
    icon: TrendingUp,
    title: "Savdo tahlili",
    description:
      "Kunlik, haftalik va oylik savdo ko'rsatkichlarini grafik va jadvallar orqali tahlil qiling.",
  },
  {
    icon: Users,
    title: "Mijozlar bazasi",
    description:
      "Mijozlar ma'lumotlarini saqlang, buyurtma tarixini ko'ring va xizmat sifatini oshiring.",
  },
  {
    icon: Truck,
    title: "Yetkazib berish kuzatuvi",
    description:
      "Buyurtma holatlarini real vaqtda kuzating — kutilmoqda, yetkazilmoqda va yetkazildi.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Barcha kerakli vositalar bir joyda
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            Tijorat platformasi sizning savdo-sotiq biznesingiz uchun zarur bo{"'"}lgan barcha imkoniyatlarni taqdim etadi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/15 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
