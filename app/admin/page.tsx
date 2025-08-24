"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminLoginForm } from "@/components/admin-login-form"
import { isAdminAuthenticated } from "@/lib/admin-auth"

export default function AdminLoginPage() {
  const router = useRouter()

  useEffect(() => {
    if (isAdminAuthenticated()) {
      router.push("/admin/dashboard")
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <AdminLoginForm />
    </div>
  )
}
