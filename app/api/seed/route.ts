import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST() {
  const supabase = await createClient()

  // Get categories
  const { data: categories } = await supabase.from("categories").select("id, name")
  if (!categories || categories.length === 0) {
    return NextResponse.json({ error: "Kategoriyalar topilmadi" }, { status: 400 })
  }

  const catMap: Record<string, string> = {}
  for (const cat of categories) {
    catMap[cat.name] = cat.id
  }

  // Check if products already exist
  const { count } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })

  if (count && count > 0) {
    return NextResponse.json({ message: "Namuna ma'lumotlar allaqachon mavjud" })
  }

  // Seed products
  const products = [
    { name: "iPhone 15 Pro", description: "Apple iPhone 15 Pro 256GB, Titanium Blue", price: 14500000, stock: 25, category: "Elektronika" },
    { name: "Samsung Galaxy S24", description: "Samsung Galaxy S24 Ultra 512GB", price: 16200000, stock: 18, category: "Elektronika" },
    { name: "MacBook Air M3", description: "Apple MacBook Air 15 dyuym, M3 chip, 16GB RAM", price: 19800000, stock: 10, category: "Elektronika" },
    { name: "AirPods Pro 2", description: "Apple AirPods Pro 2-avlod USB-C", price: 3200000, stock: 45, category: "Elektronika" },
    { name: "Erkaklar ko'ylagi", description: "Klassik oq ko'ylak, 100% paxta", price: 189000, stock: 100, category: "Kiyim-kechak" },
    { name: "Ayollar libosi", description: "Zamonaviy yozgi libos, turli ranglar", price: 245000, stock: 80, category: "Kiyim-kechak" },
    { name: "Bolalar kostyumi", description: "Bolalar sport kostyumi, 4-12 yosh", price: 159000, stock: 60, category: "Kiyim-kechak" },
    { name: "Palov guruchi", description: "Laser guruch, 5 kg, premium sifat", price: 85000, stock: 200, category: "Oziq-ovqat" },
    { name: "Zaytun moyi", description: "Extra virgin zaytun moyi, 1 litr, Ispaniya", price: 125000, stock: 75, category: "Oziq-ovqat" },
    { name: "Milliy non", description: "Toshkent tandir noni, kunlik yangi", price: 5000, stock: 500, category: "Oziq-ovqat" },
    { name: "Oshxona to'plami", description: "24 ta predmet, zanglamaydigan po'lat", price: 450000, stock: 30, category: "Uy-ro'zg'or" },
    { name: "LED chiroq to'plami", description: "Smart LED chiroqlar, 4 dona, WiFi boshqaruv", price: 320000, stock: 40, category: "Uy-ro'zg'or" },
    { name: "Yugurish poyabzali", description: "Nike Air Max, barcha o'lchamlar", price: 890000, stock: 35, category: "Sport" },
    { name: "Yoga matrasi", description: "Premium yoga matrasi, 6mm qalinlik", price: 175000, stock: 50, category: "Sport" },
    { name: "Yuz kremi", description: "Premium yuz parvarish kremi, 50ml", price: 95000, stock: 120, category: "Go'zallik" },
    { name: "Atir to'plami", description: "Erkaklar uchun atir, 100ml", price: 350000, stock: 65, category: "Go'zallik" },
  ]

  const productInserts = products.map((p) => ({
    name: p.name,
    description: p.description,
    price: p.price,
    stock: p.stock,
    category_id: catMap[p.category] || null,
    is_active: true,
  }))

  const { data: insertedProducts, error: productsError } = await supabase
    .from("products")
    .insert(productInserts)
    .select()

  if (productsError) {
    return NextResponse.json({ error: "Mahsulotlar: " + productsError.message }, { status: 500 })
  }

  // Seed orders
  const orderData = [
    { customer_name: "Akbar Rahimov", customer_phone: "+998901234567", customer_address: "Toshkent, Chilonzor 7", status: "delivered", items: [0, 3] },
    { customer_name: "Gulnora Karimova", customer_phone: "+998935556677", customer_address: "Samarqand, Registon ko'chasi", status: "delivering", items: [4, 5, 6] },
    { customer_name: "Bobur Umarov", customer_phone: "+998977778899", customer_address: "Buxoro, Lyabi Hauz", status: "pending", items: [2] },
    { customer_name: "Dilorom Azimova", customer_phone: "+998911112233", customer_address: "Namangan, Markaziy bozor", status: "confirmed", items: [7, 8, 9] },
    { customer_name: "Jasur Toshmatov", customer_phone: "+998943334455", customer_address: "Toshkent, Yunusobod 4", status: "delivered", items: [12, 13] },
    { customer_name: "Madina Sobirov", customer_phone: "+998951234567", customer_address: "Toshkent, Sergeli 7", status: "pending", items: [1, 10] },
    { customer_name: "Otabek Nazarov", customer_phone: "+998997776655", customer_address: "Farg'ona, Mustaqillik ko'chasi", status: "delivered", items: [14, 15] },
    { customer_name: "Zulfiya Abdullayeva", customer_phone: "+998931122334", customer_address: "Andijon, Bobur ko'chasi", status: "cancelled", items: [11] },
  ]

  for (const order of orderData) {
    const orderItems = order.items
      .map((idx) => insertedProducts?.[idx])
      .filter(Boolean)

    const total = orderItems.reduce(
      (sum, p) => sum + Number(p!.price),
      0
    )

    const { data: createdOrder, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name: order.customer_name,
        customer_phone: order.customer_phone,
        customer_address: order.customer_address,
        status: order.status,
        total: total,
      })
      .select()
      .single()

    if (orderError || !createdOrder) continue

    const items = orderItems.map((p) => ({
      order_id: createdOrder.id,
      product_id: p!.id,
      product_name: p!.name,
      price: Number(p!.price),
      quantity: 1,
    }))

    await supabase.from("order_items").insert(items)
  }

  return NextResponse.json({ message: "Namuna ma'lumotlar muvaffaqiyatli qo'shildi!" })
}
