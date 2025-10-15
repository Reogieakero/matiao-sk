"use client"

import { usePathname } from "next/navigation"
import { MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  const pathname = usePathname()

  // Don't show footer on admin pages
  if (pathname?.startsWith("/admin")) {
    return null
  }

  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-3 text-foreground">Barangay Matiao</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Serving our community with transparency, dedication, and excellence. Your trusted local government unit.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-3 text-foreground">Contact Us</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>Barangay Matiao, Municipality, Province</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0 text-primary" />
                <span>(123) 456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0 text-primary" />
                <span>barangay.matiao@example.com</span>
              </div>
            </div>
          </div>

          {/* Office Hours */}
          <div>
            <h3 className="font-bold text-lg mb-3 text-foreground">Office Hours</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>Monday - Friday</p>
              <p className="font-medium text-foreground">8:00 AM - 5:00 PM</p>
              <p className="mt-2">Saturday</p>
              <p className="font-medium text-foreground">8:00 AM - 12:00 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Barangay Matiao. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
