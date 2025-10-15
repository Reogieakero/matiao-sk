"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  getFromStorage,
  addToStorage,
  updateInStorage,
  deleteFromStorage,
  STORAGE_KEYS,
  type Meeting,
} from "@/utils/local-storage-utils"
import { Plus, Edit, Trash2, Calendar, Clock, MapPin } from "lucide-react"

export default function AdminMeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    venue: "",
    description: "",
  })

  const loadMeetings = () => {
    const data = getFromStorage<Meeting>(STORAGE_KEYS.MEETINGS)
    const sorted = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    setMeetings(sorted)
  }

  useEffect(() => {
    loadMeetings()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingId) {
      // Update existing meeting
      updateInStorage<Meeting>(STORAGE_KEYS.MEETINGS, editingId, formData)
    } else {
      // Create new meeting
      const newMeeting: Meeting = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
      }
      addToStorage(STORAGE_KEYS.MEETINGS, newMeeting)
    }

    // Reset form and close dialog
    setFormData({ title: "", date: "", time: "", venue: "", description: "" })
    setEditingId(null)
    setIsDialogOpen(false)
    loadMeetings()
  }

  const handleEdit = (meeting: Meeting) => {
    setFormData({
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      venue: meeting.venue,
      description: meeting.description,
    })
    setEditingId(meeting.id)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this meeting?")) {
      deleteFromStorage(STORAGE_KEYS.MEETINGS, id)
      loadMeetings()
    }
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingId(null)
    setFormData({ title: "", date: "", time: "", venue: "", description: "" })
  }

  const isPastMeeting = (date: string) => {
    return new Date(date) < new Date()
  }

  return (
    <ProtectedRoute>
      <AdminNav />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Manage Meetings</h1>
            <p className="text-muted-foreground">Create and manage meeting schedules and events</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleDialogClose()}>
                <Plus size={18} className="mr-2" />
                New Meeting
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Meeting" : "Create New Meeting"}</DialogTitle>
                <DialogDescription>
                  {editingId ? "Update the meeting details below." : "Fill in the details for the new meeting."}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Meeting Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Monthly Barangay Assembly"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time">Time *</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="venue">Venue *</Label>
                  <Input
                    id="venue"
                    placeholder="e.g., Barangay Hall"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Meeting agenda and details..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={5}
                    required
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingId ? "Update" : "Create"} Meeting</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Meetings List */}
        {meetings.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">No meetings scheduled yet.</p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus size={18} className="mr-2" />
                Create First Meeting
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {meetings.map((meeting) => (
              <Card key={meeting.id} className={isPastMeeting(meeting.date) ? "opacity-60" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-xl">{meeting.title}</CardTitle>
                        {isPastMeeting(meeting.date) ? (
                          <Badge variant="secondary">Past Event</Badge>
                        ) : (
                          <Badge className="bg-success text-white">Upcoming</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{meeting.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-primary" />
                          <span className="text-foreground">
                            {new Date(meeting.date).toLocaleDateString("en-US", {
                              weekday: "short",
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="text-primary" />
                          <span className="text-foreground">{meeting.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-primary" />
                          <span className="text-foreground">{meeting.venue}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(meeting)}>
                        <Edit size={16} />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive hover:text-destructive bg-transparent"
                        onClick={() => handleDelete(meeting.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
