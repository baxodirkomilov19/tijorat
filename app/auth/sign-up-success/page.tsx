import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MailCheck, ArrowLeft } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Card className="border-border/50 shadow-xl shadow-primary/5 text-center">
          <CardHeader className="pb-2">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <MailCheck className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">
              Emailingizni tekshiring
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Hisobingizni tasdiqlash uchun elektron pochtangizga yuborilgan havolani bosing
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <Button asChild variant="outline" className="w-full h-11 bg-transparent">
              <Link href="/auth/login" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Kirish sahifasiga qaytish
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
