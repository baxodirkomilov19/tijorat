import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Abdulloh Karimov",
    role: "Karimov Electronics asoschi",
    content:
      "Tijorat platformasi bizning savdo jarayonimizni butunlay o'zgartirdi. Endi barcha mahsulotlar va buyurtmalarni bir joydan boshqaraman.",
    initials: "AK",
  },
  {
    name: "Nilufar Rahimova",
    role: "Fashion Boutique egasi",
    content:
      "Juda qulay va chiroyli dizayn. Har kuni savdo tahlillarini ko'rib, biznesimni yaxshiroq boshqaryapman.",
    initials: "NR",
  },
  {
    name: "Sardor Toshmatov",
    role: "Toshkent Bozor do'koni",
    content:
      "Buyurtmalar tizimi juda yaxshi ishlaydi. Mijozlarimga tezkor xizmat ko'rsata olaman. Tavsiya qilaman!",
    initials: "ST",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Foydalanuvchilarimiz fikrlari
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            Minglab tadbirkorlar Tijorat platformasidan mamnun
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm"
            >
              <p className="text-muted-foreground leading-relaxed">
                {'"'}{testimonial.content}{'"'}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
