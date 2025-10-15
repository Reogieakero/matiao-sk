// pages/api/announcements.ts

// Assuming Announcement type and generateId are accessible/defined from your utility files
import { type Announcement } from "@/utils/api-utils" 
import { generateId } from "@/lib/utils" 

// ⚠️ TEMPORARY IN-MEMORY STORE: REPLACE THIS FOR PRODUCTION
let announcementsStore: Announcement[] = [
  // Initial default data, which all users will now see
  {
    id: "default-1",
    title: "Welcome to Barangay Matiao Community Portal",
    content: "Thank you for joining our community portal! This platform is designed to keep you updated with the latest news, events, and advisories from the Barangay Council. Safety is our priority.",
    category: "General",
    imageUrl: "https://via.placeholder.com/600x300?text=Barangay+Matiao+Announcement",
    createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
  },
];

// Mock API handler
export default function handler(
  req: { method?: string; body: any; query: { id?: string } },
  res: { 
    status: (code: number) => { 
      json: (data: any) => void;
      end: (message?: string) => void;
    };
    setHeader: (key: string, value: string[]) => void;
  }
) {
  const { method, body, query } = req

  switch (method) {
    // GET: Retrieve all announcements (Used by User and Admin pages)
    case 'GET':
      // Sort by creation date descending (latest first)
      const sortedAnnouncements = announcementsStore.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      return res.status(200).json(sortedAnnouncements)

    // POST: Create a new announcement (Used by Admin page)
    case 'POST':
      const newAnnouncement: Announcement = {
        id: generateId(), 
        title: body.title,
        content: body.content,
        category: body.category,
        imageUrl: body.imageUrl,
        createdAt: new Date().toISOString(),
      }
      announcementsStore.push(newAnnouncement)
      return res.status(201).json(newAnnouncement)

    // PUT: Update an existing announcement (Used by Admin page)
    case 'PUT':
      const updateId = query.id as string
      const index = announcementsStore.findIndex(a => a.id === updateId)

      if (index !== -1) {
        const existing = announcementsStore[index]
        const updatedAnnouncement: Announcement = {
            ...existing, 
            ...body,
            id: existing.id, 
            createdAt: existing.createdAt, 
        }
        announcementsStore[index] = updatedAnnouncement
        return res.status(200).json(updatedAnnouncement)
      }
      return res.status(404).json({ message: 'Announcement not found' })

    // DELETE: Delete an announcement (Used by Admin page)
    case 'DELETE':
      const deleteId = query.id as string
      const initialLength = announcementsStore.length
      announcementsStore = announcementsStore.filter(a => a.id !== deleteId)

      if (announcementsStore.length < initialLength) {
        return res.status(200).json({ message: 'Announcement deleted' })
      }
      return res.status(404).json({ message: 'Announcement not found' })

    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE'])
      return res.status(405).end(`Method ${method} Not Allowed`)
  }
}