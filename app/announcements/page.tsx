"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { getFromStorage, STORAGE_KEYS, type Announcement } from "@/utils/local-storage-utils"
import { formatDateTime } from "@/lib/utils"
import { Bell, Calendar } from "lucide-react"
import { EmptyState } from "@/components/empty-state"
import { LoadingSpinner } from "@/components/loading-spinner"
import { cn } from "@/lib/utils" // Import cn for cleaner conditional styling

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedFilter, setSelectedFilter] = useState<string>("All")
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)

  useEffect(() => {
    const data = getFromStorage<Announcement>(STORAGE_KEYS.ANNOUNCEMENTS)
    const sorted = data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    setAnnouncements(sorted)
    setIsLoading(false)
  }, [])

  const categories = ["All", ...Array.from(new Set(announcements.map((a) => a.category).filter(Boolean)))]

  const filteredAnnouncements =
    selectedFilter === "All" ? announcements : announcements.filter((a) => a.category === selectedFilter)

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          {/* Theme: Blue Icon Background */}
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Bell size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Announcements</h1>
            <p className="text-muted-foreground">Stay updated with the latest news from Barangay Matiao</p>
          </div>
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map((category) => (
              <Button
                key={category}
                // Theme: Selected button is Yellow/Gold, unselected is Blue Outline
                className={cn(
                  "text-sm transition-all duration-200",
                  selectedFilter === category
                    ? "bg-yellow-400 text-black hover:bg-yellow-500" // Yellow solid
                    : "border-primary text-primary hover:bg-primary/10", // Blue outline
                )}
                variant={selectedFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Announcements List */}
      {filteredAnnouncements.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <EmptyState
              icon={Bell}
              title={selectedFilter === "All" ? "No announcements available" : `No ${selectedFilter} announcements`}
              description={
                selectedFilter === "All"
                  ? "Check back later for updates from the barangay office."
                  : "Try selecting a different category."
              }
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAnnouncements.map((announcement) => (
            // Pro Card Design: Subtle 3D lift on hover with Blue shadow/glow
            <Card 
                key={announcement.id} 
                className="group overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl group-hover:shadow-primary/20 flex flex-col"
            >
              {announcement.imageUrl && (
                <div className="relative h-40 w-full bg-muted">
                  <img
                    src={announcement.imageUrl || "/placeholder.svg"}
                    alt={announcement.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <CardHeader className="flex-1">
                <div className="flex flex-col gap-2">
                  <CardTitle className="text-lg line-clamp-2 text-balance">{announcement.title}</CardTitle>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar size={14} />
                      <span>{formatDateTime(announcement.createdAt)}</span>
                    </div>
                    {announcement.category && (
                      <Badge 
                        // Theme: Blue outline badge for clean category tag
                        variant="outline" 
                        className="text-xs border-primary text-primary bg-primary/10"
                      >
                        {announcement.category}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{announcement.content}</p>
                <Button
                  variant="outline"
                  size="sm"
                  // Theme: Read More button changes to Yellow/Gold on hover
                  className="w-full bg-transparent border-gray-200 transition-colors duration-200 hover:bg-yellow-400 hover:text-black hover:border-yellow-400"
                  onClick={() => setSelectedAnnouncement(announcement)}
                >
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Full Announcement Dialog (WIDER VERSION) */}
      <Dialog open={!!selectedAnnouncement} onOpenChange={() => setSelectedAnnouncement(null)}>
        {/* Changed to max-w-5xl (for maximum width) and ensured w-full */}
        <DialogContent className="w-full max-w-5xl max-h-[90vh] overflow-y-auto"> 
          {selectedAnnouncement && (
            <>
              {selectedAnnouncement.imageUrl && (
                <div className="relative h-64 w-full bg-muted rounded-lg overflow-hidden -mt-6 -mx-6 mb-4">
                  <img
                    src={selectedAnnouncement.imageUrl || "/placeholder.svg"}
                    alt={selectedAnnouncement.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <DialogTitle className="text-2xl text-balance">{selectedAnnouncement.title}</DialogTitle>
                  {/* Theme: Blue outline badge in dialog */}
                  {selectedAnnouncement.category && (
                    <Badge variant="outline" className="border-primary text-primary bg-primary/10">
                      {selectedAnnouncement.category}
                    </Badge>
                  )}
                </div>
                <DialogDescription className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} />
                  <span>{formatDateTime(selectedAnnouncement.createdAt)}</span>
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap text-pretty">
                  {selectedAnnouncement.content}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}