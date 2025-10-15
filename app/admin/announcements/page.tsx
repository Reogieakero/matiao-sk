// AdminAnnouncementsPage.tsx
"use client"

import type React from "react"
import { useEffect, useState, useCallback } from "react" // Added useCallback
import { ProtectedRoute } from "@/components/protected-route"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
  type Announcement,
} from "@/utils/local-storage-utils"
import { formatDateTime, fileToDataURL } from "@/lib/utils" // Import fileToDataURL
import { Plus, Edit, Trash2, Bell, Filter, Image as ImageIcon, X } from "lucide-react" // Added X icon

const ANNOUNCEMENT_CATEGORIES = [
  "All",
  "Announcement",
  "Advisory",
  "Response",
  "Events",
  "Financial Aids",
  "Health",
  "Safety",
  "General",
] as const

// Define a type for the image part of the form data
type ImageInput = {
  imageUrl: string // Base64 Data URL string
}

// Combine all form data parts
type AnnouncementFormData = Omit<Announcement, "id" | "createdAt" | "imageUrl" | "category"> & {
  category: typeof ANNOUNCEMENT_CATEGORIES[number] | string // category can be one of the const list or an empty string
} & ImageInput

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false)
  const [filterCategory, setFilterCategory] = useState("All")
  const [imagePreview, setImagePreview] = useState<string>("") // Base64 string for preview

  const initialFormData: AnnouncementFormData = {
    title: "",
    content: "",
    category: "",
    imageUrl: "",
  }

  const [formData, setFormData] = useState<AnnouncementFormData>(initialFormData)

  const loadAnnouncements = () => {
    const data = getFromStorage<Announcement>(STORAGE_KEYS.ANNOUNCEMENTS)
    const sorted = data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    setAnnouncements(sorted)
  }

  useEffect(() => {
    loadAnnouncements()
  }, [])

  // Function to handle the file upload/drop
  const handleFileChange = useCallback(async (file: File | null) => {
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image file.")
        return
      }
      try {
        const dataUrl = await fileToDataURL(file) // Convert File to Base64
        setFormData((prev) => ({ ...prev, imageUrl: dataUrl }))
        setImagePreview(dataUrl)
      } catch (error) {
        console.error("Error converting file to Data URL:", error)
        alert("Could not process image file.")
        setFormData((prev) => ({ ...prev, imageUrl: "" }))
        setImagePreview("")
      }
    } else {
      setFormData((prev) => ({ ...prev, imageUrl: "" }))
      setImagePreview("")
    }
  }, [])

  // Set the preview when editing
  useEffect(() => {
    if (editingId && formData.imageUrl) {
      setImagePreview(formData.imageUrl)
    }
  }, [editingId, formData.imageUrl])


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Ensure category is selected
    if (!formData.category) {
        alert("Please select a category.")
        return
    }

    // Prepare data for storage, excluding the 'category' type check which is only for the UI Select
    const announcementData = {
        title: formData.title,
        content: formData.content,
        category: formData.category,
        imageUrl: formData.imageUrl,
    }

    if (editingId) {
      updateInStorage<Announcement>(STORAGE_KEYS.ANNOUNCEMENTS, editingId, announcementData)
    } else {
      const newAnnouncement: Announcement = {
        id: Date.now().toString(),
        ...announcementData,
        createdAt: new Date().toISOString(),
      }
      addToStorage(STORAGE_KEYS.ANNOUNCEMENTS, newAnnouncement)
    }

    setFormData(initialFormData)
    setEditingId(null)
    setIsDialogOpen(false)
    setImagePreview("")
    loadAnnouncements()
  }

  const handleEdit = (announcement: Announcement) => {
    setIsDetailDialogOpen(false)
    setFormData({
      title: announcement.title,
      content: announcement.content,
      category: announcement.category || "",
      imageUrl: announcement.imageUrl || "",
    })
    setEditingId(announcement.id)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      deleteFromStorage(STORAGE_KEYS.ANNOUNCEMENTS, id)
      setIsDetailDialogOpen(false)
      loadAnnouncements()
    }
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingId(null)
    setFormData(initialFormData)
    setImagePreview("")
  }

  const handleViewDetails = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement)
    setIsDetailDialogOpen(true)
  }

  const handleDetailDialogClose = () => {
    setSelectedAnnouncement(null)
    setIsDetailDialogOpen(false)
  }

  // Filter announcements by category
  const filteredAnnouncements =
    filterCategory === "All"
      ? announcements
      : announcements.filter((a) => a.category === filterCategory)

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    // You can add a visual cue here if needed
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileChange(file)
    }
  }

  const handleRemoveImage = () => {
    handleFileChange(null)
  }


  return (
    <ProtectedRoute>
      <AdminNav />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header and Filter/New Button */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Manage Announcements</h1>
            <p className="text-muted-foreground">Create and manage barangay announcements</p>
          </div>

          <div className="flex gap-2">
            {/* Category Filter */}
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {ANNOUNCEMENT_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Create/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => handleDialogClose()}>
                  <Plus size={18} className="mr-2" />
                  New Announcement
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingId ? "Edit Announcement" : "Create New Announcement"}</DialogTitle>
                  <DialogDescription>
                    {editingId
                      ? "Update the announcement details below."
                      : "Fill in the details for the new announcement."}
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      placeholder="Announcement title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                      required
                    >
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {ANNOUNCEMENT_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* START: File Input / Drag & Drop Area */}
                  <div className="space-y-2">
                    <Label htmlFor="file-upload">Poster Image (Drag & Drop or Select)</Label>
                    {!imagePreview ? (
                      <div
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-muted-foreground/50 rounded-lg hover:border-primary transition-colors cursor-pointer"
                        onClick={() => document.getElementById("file-upload")?.click()}
                      >
                        <ImageIcon className="w-8 h-8 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">Drag and drop an image here, or click to select a file.</p>
                        <Input
                          id="file-upload"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                        />
                      </div>
                    ) : (
                      <div className="relative mt-2 border rounded-md overflow-hidden group">
                        <img
                          src={imagePreview}
                          alt="Poster Preview"
                          className="w-full h-48 object-cover"
                          onError={(e) => {
                            e.currentTarget.src = "https://via.placeholder.com/400x200?text=Image+Not+Found"
                          }}
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2 rounded-full opacity-100 transition-opacity"
                          onClick={handleRemoveImage}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                  {/* END: File Input / Drag & Drop Area */}

                  <div className="space-y-2">
                    <Label htmlFor="content">Content *</Label>
                    <Textarea
                      id="content"
                      placeholder="Announcement content..."
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      rows={8}
                      required
                      className="resize-y break-words"
                    />
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={handleDialogClose}>
                      Cancel
                    </Button>
                    <Button type="submit">{editingId ? "Update" : "Create"} Announcement</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Announcements List (rest of the component remains the same) */}
        {filteredAnnouncements.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Bell size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">No announcements yet.</p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus size={18} className="mr-2" />
                Create First Announcement
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAnnouncements.map((announcement) => (
              <Card
                key={announcement.id}
                className="flex flex-col h-full overflow-hidden group"
              >
                {announcement.imageUrl && (
                  <div className="h-40 w-full bg-muted overflow-hidden rounded-t-lg">
                    <img
                      src={announcement.imageUrl}
                      alt={announcement.title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "https://via.placeholder.com/400x200?text=Image+Unavailable"
                      }}
                    />
                  </div>
                )}

                <CardHeader className="flex-grow pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <CardTitle className="text-xl font-semibold line-clamp-2 break-words">
                        {announcement.title}
                      </CardTitle>
                    </div>
                    {announcement.category && (
                      <Badge
                        variant="secondary"
                        className="ml-2 flex-shrink-0 whitespace-nowrap"
                      >
                        {announcement.category}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatDateTime(announcement.createdAt)}
                  </p>
                </CardHeader>

                <CardContent className="flex flex-col justify-between pt-0 pb-4">
                  <div
                    onClick={() => handleViewDetails(announcement)}
                    className="cursor-pointer hover:bg-muted/50 p-2 -mx-2 rounded-md transition-colors"
                  >
                    <p className="text-muted-foreground text-sm mb-2 line-clamp-3">
                      {announcement.content}
                    </p>
                    <span className="text-sm text-primary font-medium hover:underline">
                      Read more
                    </span>
                  </div>

                  <div className="flex gap-2 justify-end pt-3 border-t mt-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEdit(announcement)
                      }}
                    >
                      <Edit size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(announcement.id)
                      }}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Detail Dialog */}
      {selectedAnnouncement && (
        <Dialog open={isDetailDialogOpen} onOpenChange={handleDetailDialogClose}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <DialogTitle className="text-2xl break-words">
                  {selectedAnnouncement.title}
                </DialogTitle>
                {selectedAnnouncement.category && (
                  <Badge variant="secondary">{selectedAnnouncement.category}</Badge>
                )}
              </div>
              <DialogDescription className="text-sm text-muted-foreground">
                Posted: {formatDateTime(selectedAnnouncement.createdAt)}
              </DialogDescription>
            </DialogHeader>

            {selectedAnnouncement.imageUrl && (
              <div className="h-64 w-full bg-muted overflow-hidden rounded-md">
                <img
                  src={selectedAnnouncement.imageUrl}
                  alt={selectedAnnouncement.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/600x300?text=Image+Not+Found"
                  }}
                />
              </div>
            )}

            <div className="pt-2">
              <h3 className="text-lg font-semibold mb-2">Content</h3>
              <p className="whitespace-pre-wrap text-foreground">{selectedAnnouncement.content}</p>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button size="sm" variant="outline" onClick={() => handleEdit(selectedAnnouncement)}>
                <Edit size={16} className="mr-2" /> Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleDelete(selectedAnnouncement.id)}
              >
                <Trash2 size={16} className="mr-2" /> Delete
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </ProtectedRoute>
  )
}