"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Save, ShoppingBag, Shield, User, Phone, Mail, MapPin, LogOut } from "lucide-react"
import type { User as SupabaseUser } from "@supabase/supabase-js"

interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  address: string | null
  role: string
  avatar_url: string | null
  created_at: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push("/auth/login")
        return
      }
      setUser(data.user)
      supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single()
        .then(({ data: p }) => {
          if (p) {
            setProfile(p)
            setFullName(p.full_name || "")
            setPhone(p.phone || "")
            setAddress(p.address || "")
          }
          setLoading(false)
        })
    })
  }, [router])

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    setSuccess(false)
    const supabase = createClient()
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        phone,
        address,
      })
      .eq("id", user.id)

    if (!error) {
      setSuccess(true)
      setProfile((prev) => prev ? { ...prev, full_name: fullName, phone, address } : prev)
      setTimeout(() => setSuccess(false), 3000)
    }
    setSaving(false)
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  const userInitials = fullName
    ? fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() || "U"

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Bosh sahifa
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <span className="font-bold">Tijorat</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Profile header card */}
        <Card className="mb-6 overflow-hidden">
          <div className="h-24 sm:h-32 bg-gradient-to-br from-foreground/5 to-foreground/10" />
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 sm:-mt-12">
              <Avatar className="h-20 w-20 sm:h-24 sm:w-24 border-4 border-background shadow-lg">
                <AvatarFallback className="text-xl sm:text-2xl font-bold bg-primary text-primary-foreground">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 sm:pb-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold">
                    {fullName || "Foydalanuvchi"}
                  </h1>
                  <Badge
                    variant={profile?.role === "admin" ? "default" : "secondary"}
                    className="w-fit"
                  >
                    {profile?.role === "admin" ? (
                      <span className="flex items-center gap-1">
                        <Shield className="h-3 w-3" />
                        Admin
                      </span>
                    ) : (
                      "Foydalanuvchi"
                    )}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{user?.email}</p>
              </div>
              {profile?.role === "admin" && (
                <Button variant="outline" size="sm" asChild className="bg-transparent w-fit">
                  <Link href="/dashboard">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Boshqaruv
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Edit form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Shaxsiy ma{"'"}lumotlar
            </CardTitle>
            <CardDescription>
              Profil ma{"'"}lumotlaringizni yangilang
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {success && (
              <div className="rounded-lg bg-primary/10 border border-primary/20 px-4 py-3 text-sm text-primary font-medium">
                Ma{"'"}lumotlar muvaffaqiyatli saqlandi!
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="full_name" className="flex items-center gap-2">
                <User className="h-3.5 w-3.5 text-muted-foreground" />
                To{"'"}liq ism
              </Label>
              <Input
                id="full_name"
                placeholder="Ismingiz Familiyangiz"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                Email
              </Label>
              <Input
                id="email"
                value={user?.email || ""}
                disabled
                className="h-11 bg-muted/50"
              />
              <p className="text-xs text-muted-foreground">
                Emailni o{"'"}zgartirish imkoni yo{"'"}q
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                Telefon raqam
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+998 90 123 45 67"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                Manzil
              </Label>
              <Input
                id="address"
                placeholder="Shahar, tuman, ko'cha"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button onClick={handleSave} disabled={saving} className="gap-2">
                <Save className="h-4 w-4" />
                {saving ? "Saqlanmoqda..." : "Saqlash"}
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="gap-2 text-destructive hover:text-destructive bg-transparent"
              >
                <LogOut className="h-4 w-4" />
                Hisobdan chiqish
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
