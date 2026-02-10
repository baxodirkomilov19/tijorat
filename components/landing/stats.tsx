const stats = [
  { value: "5,000+", label: "Faol foydalanuvchilar" },
  { value: "120,000+", label: "Mahsulotlar qo'shilgan" },
  { value: "85,000+", label: "Buyurtmalar bajarilgan" },
  { value: "99.9%", label: "Tizim ishonchliligi" },
]

export function Stats() {
  return (
    <section id="stats" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-primary p-10 sm:p-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground tracking-tight text-balance">
              Raqamlar o{"'"}zi uchun gapiradi
            </h2>
            <p className="mt-3 text-primary-foreground/80 text-lg">
              Tijorat platformasiga ishonch bildirgan minglab tadbirkorlar
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm sm:text-base text-primary-foreground/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
