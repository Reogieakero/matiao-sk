"use client"

import Link from "next/link"
import Image from "next/image" // Added Image component
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAdmin } from "@/context/admin-context"
import { Button } from "@/components/ui/button"
import { Bell, FileText, Users, Calendar, Settings, LogOut, Menu, X } from "lucide-react"
import { useState } from "react"

const navLinks = [
  { href: "/admin/dashboard", label: "Dashboard", icon: Settings },
  { href: "/admin/announcements", label: "Announcements", icon: Bell },
  { href: "/admin/officials", label: "Officials", icon: Users },
  { href: "/admin/reports", label: "Reports", icon: FileText },
  { href: "/admin/meetings", label: "Meetings", icon: Calendar },
  { href: "/admin/document-types", label: "Document Types", icon: FileText },
  { href: "/admin/document-requests", label: "Document Requests", icon: FileText },
]

export function AdminNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { logout } = useAdmin()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push("/admin/login")
  }

  return (
    <nav className="border-b bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            {/* Logo updated to use Image for Matiao logo */}
            <div className="h-10 w-10 relative">
              <Image
                src="/images/matiao-logo-circle.png"
                alt="Barangay Matiao Logo"
                fill
                sizes="40px"
                className="rounded-full object-cover" // Added rounded-full for circular shape
              />
            </div>
            {/* End of Logo update */}
            <div className="hidden sm:block">
              <div className="font-bold text-lg text-foreground">Admin Dashboard</div>
              <div className="text-xs text-muted-foreground">Barangay Matiao</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    pathname === link.href ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted",
                  )}
                >
                  <Icon size={18} />
                  {link.label}
                </Link>
              )
            })}
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="sm"
              className="ml-2 text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut size={18} className="mr-2" />
              Logout
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-md p-2 text-foreground hover:bg-muted"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium transition-colors",
                    pathname === link.href ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted",
                  )}
                >
                  <Icon size={18} />
                  {link.label}
                </Link>
              )
            })}
            <Button
              onClick={() => {
                setMobileMenuOpen(false)
                handleLogout()
              }}
              variant="ghost"
              className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut size={18} className="mr-2" />
              Logout
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}