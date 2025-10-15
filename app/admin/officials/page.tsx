"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { FileUpload } from "@/components/file-upload"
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
  type Official,
} from "@/utils/local-storage-utils"
import { Users, Save, Plus, Edit, Trash2 } from "lucide-react"

const statusColors = {
  "In Barangay": "bg-success text-white",
  "On Leave": "bg-warning text-white",
  "On Travel": "bg-info text-white",
} as const

export default function AdminOfficialsPage() {
  const [officials, setOfficials] = useState<Official[]>([])
  const [editingStatuses, setEditingStatuses] = useState<Record<string, Official["status"]>>({})
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    position: "",
    category: "" as Official["category"] | "",
    status: "In Barangay" as Official["status"],
    imageUrl: "",
    contact: "",
  })

  const loadOfficials = () => {
    const data = getFromStorage<Official>(STORAGE_KEYS.OFFICIALS)
    setOfficials(data)
  }

  useEffect(() => {
    loadOfficials()
  }, [])

  const handleStatusChange = (id: string, status: Official["status"]) => {
    setEditingStatuses((prev) => ({ ...prev, [id]: status }))
  }

  const handleSave = (id: string) => {
    const newStatus = editingStatuses[id]
    if (newStatus) {
      updateInStorage<Official>(STORAGE_KEYS.OFFICIALS, id, { status: newStatus })
      loadOfficials()
      // Remove from editing statuses
      setEditingStatuses((prev) => {
        const updated = { ...prev }
        delete updated[id]
        return updated
      })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingId) {
      // Update existing official
      updateInStorage<Official>(STORAGE_KEYS.OFFICIALS, editingId, formData as Partial<Official>)
    } else {
      // Create new official
      const newOfficial: Official = {
        id: Date.now().toString(),
        ...(formData as Omit<Official, "id">),
      }
      addToStorage(STORAGE_KEYS.OFFICIALS, newOfficial)
    }

    setFormData({
      name: "",
      position: "",
      category: "",
      status: "In Barangay",
      imageUrl: "",
      contact: "",
    })
    setEditingId(null)
    setIsDialogOpen(false)
    loadOfficials()
  }

  const handleEdit = (official: Official) => {
    setFormData({
      name: official.name,
      position: official.position,
      category: official.category,
      status: official.status,
      imageUrl: official.imageUrl || "",
      contact: official.contact || "",
    })
    setEditingId(official.id)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this official?")) {
      deleteFromStorage(STORAGE_KEYS.OFFICIALS, id)
      loadOfficials()
    }
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingId(null)
    setFormData({
      name: "",
      position: "",
      category: "",
      status: "In Barangay",
      imageUrl: "",
      contact: "",
    })
  }

  // Group officials by category
  const groupedOfficials = officials.reduce(
    (acc, official) => {
      if (!acc[official.category]) {
        acc[official.category] = []
      }
      acc[official.category].push(official)
      return acc
    },
    {} as Record<Official["category"], Official[]>,
  )

  return (
    <ProtectedRoute>
      <AdminNav />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Manage Officials</h1>
            <p className="text-muted-foreground">Add new members and update official status</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleDialogClose()}>
                <Plus size={18} className="mr-2" />
                Add New Member
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Official" : "Add New Official"}</DialogTitle>
                <DialogDescription>
                  {editingId ? "Update the official details below." : "Fill in the details for the new official."}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Juan Dela Cruz"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="position">Position *</Label>
                  <Input
                    id="position"
                    placeholder="e.g., Barangay Captain, Kagawad"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value as Official["category"] })}
                    required
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Barangay Officials">Barangay Officials</SelectItem>
                      <SelectItem value="SK Officials">SK Officials</SelectItem>
                      <SelectItem value="Barangay Staff">Barangay Staff</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status *</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as Official["status"] })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="In Barangay">In Barangay</SelectItem>
                      <SelectItem value="On Leave">On Leave</SelectItem>
                      <SelectItem value="On Travel">On Travel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">Contact Number (Optional)</Label>
                  <Input
                    id="contact"
                    placeholder="0917-123-4567"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  />
                </div>

                <FileUpload
                  label="Profile Photo (Optional)"
                  value={formData.imageUrl}
                  onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                />

                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingId ? "Update" : "Add"} Official</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Officials Grid - Grouped by Category */}
        {officials.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Users size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">No officials information available.</p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus size={18} className="mr-2" />
                Add First Official
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedOfficials).map(([category, categoryOfficials]) => (
              <div key={category}>
                <h2 className="text-2xl font-bold text-foreground mb-4">{category}</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryOfficials.map((official) => {
                    const currentStatus = editingStatuses[official.id] || official.status
                    const hasChanges = editingStatuses[official.id] && editingStatuses[official.id] !== official.status

                    return (
                      <Card key={official.id} className={hasChanges ? "border-primary" : ""}>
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
                                <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-secondary/10 text-secondary text-3xl font-bold">
                                  {official.name.charAt(0)}
                                </div>
                              )}
                              <CardTitle className="text-xl mb-1">{official.name}</CardTitle>
                              <p className="text-sm text-muted-foreground">{official.position}</p>
                              {official.contact && (
                                <p className="text-xs text-muted-foreground mt-1">{official.contact}</p>
                              )}
                            </div>
                            <div className="flex gap-1">
                              <Button size="sm" variant="ghost" onClick={() => handleEdit(official)}>
                                <Edit size={14} />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-destructive hover:text-destructive"
                                onClick={() => handleDelete(official.id)}
                              >
                                <Trash2 size={14} />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <p className="text-xs font-medium text-muted-foreground mb-1">Current Status</p>
                            <Badge className={statusColors[official.status]}>{official.status}</Badge>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor={`status-${official.id}`}>Update Status</Label>
                            <Select
                              value={currentStatus}
                              onValueChange={(value) => handleStatusChange(official.id, value as Official["status"])}
                            >
                              <SelectTrigger id={`status-${official.id}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="In Barangay">In Barangay</SelectItem>
                                <SelectItem value="On Leave">On Leave</SelectItem>
                                <SelectItem value="On Travel">On Travel</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {hasChanges && (
                            <Button onClick={() => handleSave(official.id)} className="w-full">
                              <Save size={16} className="mr-2" />
                              Save Changes
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
