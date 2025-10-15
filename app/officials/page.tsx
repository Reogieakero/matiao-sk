"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getFromStorage, STORAGE_KEYS, type Official } from "@/utils/local-storage-utils"
import { Users, Phone } from "lucide-react"

const statusColors = {
  "In Barangay": "bg-success text-white",
  "On Leave": "bg-warning text-white",
  "On Travel": "bg-info text-white",
} as const

export default function OfficialsPage() {
  const [officials, setOfficials] = useState<Official[]>([])

  useEffect(() => {
    const data = getFromStorage<Official>(STORAGE_KEYS.OFFICIALS)
    setOfficials(data)
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
            <Users size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Barangay Officials</h1>
            <p className="text-muted-foreground">Meet your local government officials and their current status</p>
          </div>
        </div>
      </div>

      {/* Officials Grid */}
      {officials.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Users size={48} className="mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No officials information available.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {officials.map((official) => (
            <Card key={official.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    {official.imageUrl ? (
                      <div className="mb-4 h-24 w-24 rounded-full overflow-hidden bg-muted">
                        <img
                          src={official.imageUrl || "/placeholder.svg"}
                          alt={official.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary text-3xl font-bold">
                        {official.name.charAt(0)}
                      </div>
                    )}
                    <CardTitle className="text-xl mb-1">{official.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{official.position}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Current Status</p>
                  <Badge className={statusColors[official.status]}>{official.status}</Badge>
                </div>
                {official.contact && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone size={16} className="text-primary" />
                    <span>{official.contact}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
