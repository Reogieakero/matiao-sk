"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getFromStorage, STORAGE_KEYS, type Meeting } from "@/utils/local-storage-utils"
import { Calendar, Clock, MapPin } from "lucide-react"

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([])

  useEffect(() => {
    const data = getFromStorage<Meeting>(STORAGE_KEYS.MEETINGS)
    // Sort by date, newest first
    const sorted = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    setMeetings(sorted)
  }, [])

  const isPastMeeting = (date: string) => {
    return new Date(date) < new Date()
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Calendar size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Meetings & Events</h1>
            <p className="text-muted-foreground">Upcoming barangay assemblies, programs, and community events</p>
          </div>
        </div>
      </div>

      {/* Meetings List */}
      {meetings.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Calendar size={48} className="mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No meetings or events scheduled at the moment.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {meetings.map((meeting) => (
            <Card
              key={meeting.id}
              className={`overflow-hidden hover:shadow-lg transition-shadow ${
                isPastMeeting(meeting.date) ? "opacity-60" : ""
              }`}
            >
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-2xl">{meeting.title}</CardTitle>
                      {isPastMeeting(meeting.date) ? (
                        <Badge variant="secondary">Past Event</Badge>
                      ) : (
                        <Badge className="bg-success text-white">Upcoming</Badge>
                      )}
                    </div>
                    <CardDescription className="text-base">{meeting.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar size={18} className="text-primary flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">
                        {new Date(meeting.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock size={18} className="text-primary flex-shrink-0" />
                    <p className="font-medium text-foreground">{meeting.time}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin size={18} className="text-primary flex-shrink-0" />
                    <p className="font-medium text-foreground">{meeting.venue}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
