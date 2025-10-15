"use client"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  getFromStorage,
  updateInStorage,
  deleteFromStorage,
  STORAGE_KEYS,
  type Report,
} from "@/utils/local-storage-utils"
import { formatDateTime } from "@/lib/utils"
import { FileText, CheckCircle, Trash2, AlertCircle } from "lucide-react"

export default function AdminReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [filter, setFilter] = useState<"all" | "pending" | "resolved">("all")

  const loadReports = () => {
    const data = getFromStorage<Report>(STORAGE_KEYS.REPORTS)
    const sorted = data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    setReports(sorted)
  }

  useEffect(() => {
    loadReports()
  }, [])

  const handleMarkResolved = (id: string) => {
    updateInStorage<Report>(STORAGE_KEYS.REPORTS, id, { status: "resolved" })
    loadReports()
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this report?")) {
      deleteFromStorage(STORAGE_KEYS.REPORTS, id)
      loadReports()
    }
  }

  const filteredReports = reports.filter((report) => {
    if (filter === "all") return true
    return report.status === filter
  })

  const pendingCount = reports.filter((r) => r.status === "pending").length

  return (
    <ProtectedRoute>
      <AdminNav />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Manage Reports</h1>
          <p className="text-muted-foreground">Review and manage resident-submitted reports and suggestions</p>
        </div>

        {/* Stats & Filters */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-base px-4 py-2">
              Total: {reports.length}
            </Badge>
            <Badge className="bg-warning text-white text-base px-4 py-2">Pending: {pendingCount}</Badge>
          </div>

          <div className="flex gap-2">
            <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
              All
            </Button>
            <Button
              variant={filter === "pending" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("pending")}
            >
              Pending
            </Button>
            <Button
              variant={filter === "resolved" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("resolved")}
            >
              Resolved
            </Button>
          </div>
        </div>

        {/* Reports List */}
        {filteredReports.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                {filter === "all" ? "No reports submitted yet." : `No ${filter} reports.`}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card key={report.id} className={report.status === "pending" ? "border-warning" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-xl">{report.name}</CardTitle>
                        <Badge variant="secondary">{report.reportType}</Badge>
                        {report.status === "pending" ? (
                          <Badge className="bg-warning text-white">
                            <AlertCircle size={14} className="mr-1" />
                            Pending
                          </Badge>
                        ) : (
                          <Badge className="bg-success text-white">
                            <CheckCircle size={14} className="mr-1" />
                            Resolved
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{formatDateTime(report.createdAt)}</p>
                    </div>
                    <div className="flex gap-2">
                      {report.status === "pending" && (
                        <Button
                          size="sm"
                          className="bg-success hover:bg-success/90"
                          onClick={() => handleMarkResolved(report.id)}
                        >
                          <CheckCircle size={16} className="mr-1" />
                          Mark Resolved
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive hover:text-destructive bg-transparent"
                        onClick={() => handleDelete(report.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{report.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
