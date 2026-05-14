import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import { LoginForm } from "@/components/auth/login-form"
import { Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Login - Fire Safety Admin",
  description: "Login to access the admin dashboard",
}

export default async function LoginPage() {
  // Redirect if already logged in
  const session = await getSession()
  if (session) {
    redirect("/admin")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4">
      <div className="w-full max-w-md">
        <div className="bg-background rounded-xl shadow-lg p-8 border border-border">
          <div className="flex flex-col items-center mb-8">
            <div className="h-16 w-16 rounded-xl bg-primary flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-center">Admin Login</h1>
            <p className="text-muted-foreground text-center mt-2">Login to manage your fire safety website</p>
          </div>

          <LoginForm />

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Back to website
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
