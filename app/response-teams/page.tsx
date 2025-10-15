"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getFromStorage, STORAGE_KEYS, type ResponseTeam } from "@/utils/local-storage-utils"
import { AlertTriangle, Phone, MapPin } from "lucide-react"

export default function ResponseTeamsPage() {
  const [teams, setTeams] = useState<ResponseTeam[]>([])

  useEffect(() => {
    const data = getFromStorage<ResponseTeam>(STORAGE_KEYS.RESPONSE_TEAMS)
    setTeams(data)
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive text-destructive-foreground">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Disaster Response Teams</h1>
            <p className="text-muted-foreground">Emergency contacts and response team members for your area</p>
          </div>
        </div>
      </div>

      {/* Emergency Notice */}
      <Card className="mb-6 border-destructive bg-destructive/5">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground mb-1">Emergency Hotline</p>
              <p className="text-sm text-muted-foreground">
                For immediate emergency assistance, call <span className="font-bold text-destructive">911</span> or
                contact your zone's response team directly.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Response Teams Grid */}
      {teams.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <AlertTriangle size={48} className="mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No response team information available.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((team) => (
            <Card key={team.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    {team.imageUrl ? (
                      <div className="mb-4 h-24 w-24 rounded-full overflow-hidden bg-muted">
                        <img
                          src={team.imageUrl || "/placeholder.svg"}
                          alt={team.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-destructive/10 text-destructive text-3xl font-bold">
                        {team.name.charAt(0)}
                      </div>
                    )}
                    <CardTitle className="text-xl mb-1">{team.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{team.role}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Phone size={16} className="text-destructive flex-shrink-0" />
                  <a
                    href={`tel:${team.contact}`}
                    className="text-foreground hover:text-destructive transition-colors font-medium"
                  >
                    {team.contact}
                  </a>
                </div>
                {team.zone && (
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-muted-foreground flex-shrink-0" />
                    <Badge variant="outline">{team.zone}</Badge>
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
