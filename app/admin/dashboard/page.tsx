"use client"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  getFromStorage,
  STORAGE_KEYS,
  type Announcement,
  type Report,
  type Official,
  type Meeting,
} from "@/utils/local-storage-utils"
import { Bell, FileText, Users, Calendar, ArrowRight, AlertCircle, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    announcements: 0,
    pendingReports: 0,
    officials: 0,
    upcomingMeetings: 0,
  })

  useEffect(() => {
    const announcements = getFromStorage<Announcement>(STORAGE_KEYS.ANNOUNCEMENTS)
    const reports = getFromStorage<Report>(STORAGE_KEYS.REPORTS)
    const officials = getFromStorage<Official>(STORAGE_KEYS.OFFICIALS)
    const meetings = getFromStorage<Meeting>(STORAGE_KEYS.MEETINGS)

    const pendingReports = reports.filter((r) => r.status === "pending").length
    const upcomingMeetings = meetings.filter((m) => new Date(m.date) >= new Date()).length

    setStats({
      announcements: announcements.length,
      pendingReports,
      officials: officials.length,
      upcomingMeetings,
    })
  }, [])

  return (
    <ProtectedRoute>
      <AdminNav />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to the Barangay Matiao admin portal</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Announcements</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.announcements}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp size={12} />
                Active posts
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reports</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.pendingReports}</div>
              {stats.pendingReports > 0 && (
                <p className="text-xs text-destructive mt-1 font-medium">Requires attention</p>
              )}
              {stats.pendingReports === 0 && <p className="text-xs text-success mt-1">All caught up!</p>}
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Barangay Officials</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.officials}</div>
              <p className="text-xs text-muted-foreground mt-1">Registered officials</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming Meetings</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.upcomingMeetings}</div>
              <p className="text-xs text-muted-foreground mt-1">Scheduled events</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-all hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bell size={24} />
                </div>
                <CardTitle>Manage Announcements</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Create, edit, and delete barangay announcements visible to all residents.
              </p>
              <Button asChild className="w-full">
                <Link href="/admin/announcements">
                  Manage Announcements
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                  <FileText size={24} />
                </div>
                <CardTitle>Review Reports</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                View and manage resident-submitted reports and suggestions.
              </p>
              <Button asChild className="w-full" variant="secondary">
                <Link href="/admin/reports">
                  View Reports
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Users size={24} />
                </div>
                <CardTitle>Update Officials</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Update official status and manage barangay official information.
              </p>
              <Button asChild className="w-full" variant="secondary">
                <Link href="/admin/officials">
                  Manage Officials
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Calendar size={24} />
                </div>
                <CardTitle>Schedule Meetings</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Create and manage meeting schedules and community events.
              </p>
              <Button asChild className="w-full" variant="secondary">
                <Link href="/admin/meetings">
                  Manage Meetings
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all hover:-translate-y-1 md:col-span-2 lg:col-span-1">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-info/10 text-info">
                  <AlertCircle size={24} />
                </div>
                <CardTitle>View Public Site</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Preview how residents see the community portal.
              </p>
              <Button asChild className="w-full bg-transparent" variant="outline">
                <Link href="/">
                  Go to Public Site
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
