"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, Users, Calendar, AlertTriangle, FileText, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col"> 
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground">
        
        {/* Background Image Layer */}
        <div 
          className="absolute inset-0 bg-[url('/philippine-barangay-community-hall.jpg')] bg-cover bg-center" 
          aria-hidden="true"
        />
        {/* Blue Overlay Layer (Dark Blue, 60% opacity) */}
        <div className="absolute inset-0 bg-sky-700/60" /> 
        
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            {/* UPDATED: Changed text color to a golden shade of yellow (amber-300) */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance text-amber-300">
              Welcome to Barangay Matiao
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/90 text-pretty">
              Your trusted community portal for transparency, communication, and accessibility. Stay connected with your
              local government and access important information anytime, anywhere.
            </p>
            <div className="mx-auto mt-6 max-w-2xl bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <p className="text-sm leading-relaxed text-primary-foreground/95">
                This website is designed to reduce misinformation by providing verified, official announcements and
                information directly from the Barangay Matiao office. Always verify information through official
                channels.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {/* Button 1 (View Announcements): Bright Yellow/Gold Theme */}
              <Button 
                asChild 
                size="lg" 
                className="shadow-lg bg-yellow-400 text-black hover:bg-yellow-500 hover:text-black" 
              >
                <Link href="/announcements">
                  View Announcements
                </Link>
              </Button>
              {/* Button 2 (Report Issue): Blue Theme */}
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent hover:bg-primary/20 border-primary/50 shadow-lg text-primary-foreground hover:text-primary-foreground hover:border-primary"
              >
                <Link href="/report">Report an Issue</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="bg-muted/30 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">Quick Access</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/announcements" className="group">
              {/* 3D Card Hover: Blue border/shadow, Yellow icon background */}
              <Card className="h-full transition-all duration-300 transform-gpu hover:translate-y-[-0.5rem] hover:rotate-x-3 border border-gray-100 group-hover:border-primary/50 group-hover:shadow-3xl group-hover:shadow-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                      <Bell size={24} />
                    </div>
                    <CardTitle>Announcements</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Stay updated with the latest news, advisories, and important announcements from the barangay.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/officials" className="group">
              <Card className="h-full transition-all duration-300 transform-gpu hover:translate-y-[-0.5rem] hover:rotate-x-3 border border-gray-100 group-hover:border-primary/50 group-hover:shadow-3xl group-hover:shadow-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                      <Users size={24} />
                    </div>
                    <CardTitle>Officials</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Meet your barangay officials and check their current availability status.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/response-teams" className="group">
              <Card className="h-full transition-all duration-300 transform-gpu hover:translate-y-[-0.5rem] hover:rotate-x-3 border border-gray-100 group-hover:border-primary/50 group-hover:shadow-3xl group-hover:shadow-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                      <AlertTriangle size={24} />
                    </div>
                    <CardTitle>Response Teams</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Emergency contacts and disaster response team members for your area.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/meetings" className="group">
              <Card className="h-full transition-all duration-300 transform-gpu hover:translate-y-[-0.5rem] hover:rotate-x-3 border border-gray-100 group-hover:border-primary/50 group-hover:shadow-3xl group-hover:shadow-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                      <Calendar size={24} />
                    </div>
                    <CardTitle>Meetings & Events</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    View upcoming barangay assemblies, programs, and community events.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/report" className="group">
              <Card className="h-full transition-all duration-300 transform-gpu hover:translate-y-[-0.5rem] hover:rotate-x-3 border border-gray-100 group-hover:border-primary/50 group-hover:shadow-3xl group-hover:shadow-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10 text-warning group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                      <FileText size={24} />
                    </div>
                    <CardTitle>Report Issue</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Submit reports, suggestions, or concerns directly to the barangay office.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-foreground">About Barangay Matiao</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Barangay Matiao is committed to serving our community with transparency, dedication, and excellence. Our
                community portal provides residents with easy access to important information and services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through this platform, we aim to strengthen communication between the barangay government and our
                residents, ensuring that everyone stays informed and connected.
              </p>
            </div>
            <div className="relative h-64 lg:h-96 rounded-lg overflow-hidden bg-muted shadow-lg">
              <img
                src="/filipino-community-barangay-hall.jpg"
                alt="Barangay Matiao"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}