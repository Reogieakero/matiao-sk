import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AdminProvider } from "@/context/admin-context"
import { InitializeData } from "@/components/initialize-data"
import { ScrollToTop } from "@/components/scroll-to-top"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Barangay Matiao Community Portal",
  description: "Official community portal for Barangay Matiao - Stay connected with your local government",
  keywords: ["barangay", "matiao", "community", "portal", "local government", "philippines"],
  authors: [{ name: "Barangay Matiao" }],
  openGraph: {
    title: "Barangay Matiao Community Portal",
    description: "Stay connected with your local government",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <AdminProvider>
          <InitializeData />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </AdminProvider>
      </body>
    </html>
  )
}
