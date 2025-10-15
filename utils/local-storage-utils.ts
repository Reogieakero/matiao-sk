// localStorage keys
export const STORAGE_KEYS = {
  ANNOUNCEMENTS: "barangay_announcements",
  REPORTS: "barangay_reports",
  OFFICIALS: "barangay_officials",
  MEETINGS: "barangay_meetings",
  RESPONSE_TEAMS: "barangay_response_teams",
  ADMIN_SESSION: "barangay_admin_session",
  DOCUMENT_TYPES: "barangay_document_types",
  DOCUMENT_REQUESTS: "barangay_document_requests",
} as const

// Type definitions
export interface Announcement {
  id: string
  title: string
  content: string
  category?: string
  imageUrl?: string // This will store the Base64 Data URL
  createdAt: string
}

export interface Report {
  id: string
  name: string
  reportType: string
  description: string
  status: "pending" | "resolved"
  imageUrl?: string
  contactNumber?: string
  createdAt: string
}

export interface Official {
  id: string
  name: string
  position: string
  category: "Barangay Officials" | "SK Officials" | "Barangay Staff"
  status: "In Barangay" | "On Leave" | "On Travel"
  imageUrl?: string
  contact?: string
}

export interface Meeting {
  id: string
  title: string
  date: string
  time: string
  venue: string
  description: string
  createdAt: string
}

export interface ResponseTeam {
  id: string
  name: string
  role: string
  contact: string
  zone?: string
  imageUrl?: string
}

export interface AdminSession {
  isAuthenticated: boolean
  loginTime: string
}

export interface DocumentType {
  id: string
  name: string
  description: string
  requirements: string[]
  fee: number
  processingTime: string
  createdAt: string
}

export interface DocumentRequest {
  id: string
  documentTypeId: string
  documentTypeName: string
  applicantName: string
  contactNumber: string
  purokArea: string
  uploadedDocuments: string[]
  status: "pending" | "approved" | "rejected"
  remarks?: string
  createdAt: string
  processedAt?: string
}

// Generic localStorage functions
export function getFromStorage<T>(key: string): T[] {
  if (typeof window === "undefined") return []

  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : []
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error)
    return []
  }
}

export function saveToStorage<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error)
  }
}

export function addToStorage<T extends { id: string }>(key: string, item: T): void {
  const items = getFromStorage<T>(key)
  items.push(item)
  saveToStorage(key, items)
}

export function updateInStorage<T extends { id: string }>(key: string, id: string, updates: Partial<T>): void {
  const items = getFromStorage<T>(key)
  const index = items.findIndex((item) => item.id === id)

  if (index !== -1) {
    items[index] = { ...items[index], ...updates }
    saveToStorage(key, items)
  }
}

export function deleteFromStorage<T extends { id: string }>(key: string, id: string): void {
  const items = getFromStorage<T>(key)
  const filtered = items.filter((item) => item.id !== id)
  saveToStorage(key, filtered)
}

// Initialize default data
export function initializeDefaultData(): void {
  // Initialize officials if empty
  const officials = getFromStorage<Official>(STORAGE_KEYS.OFFICIALS)
  if (officials.length === 0) {
    const defaultOfficials: Official[] = [
      {
        id: "1",
        name: "Juan Dela Cruz",
        position: "Barangay Captain",
        category: "Barangay Officials",
        status: "In Barangay",
      },
      {
        id: "2",
        name: "Maria Santos",
        position: "Barangay Kagawad",
        category: "Barangay Officials",
        status: "In Barangay",
      },
      {
        id: "3",
        name: "Pedro Reyes",
        position: "Barangay Secretary",
        category: "Barangay Staff",
        status: "In Barangay",
      },
      {
        id: "4",
        name: "Ana Garcia",
        position: "Barangay Treasurer",
        category: "Barangay Staff",
        status: "In Barangay",
      },
    ]
    saveToStorage(STORAGE_KEYS.OFFICIALS, defaultOfficials)
  }

  // Initialize response teams if empty
  const teams = getFromStorage<ResponseTeam>(STORAGE_KEYS.RESPONSE_TEAMS)
  if (teams.length === 0) {
    const defaultTeams: ResponseTeam[] = [
      {
        id: "1",
        name: "Roberto Cruz",
        role: "Team Leader",
        contact: "0917-123-4567",
        zone: "Zone 1",
      },
      {
        id: "2",
        name: "Linda Fernandez",
        role: "Medical Officer",
        contact: "0918-234-5678",
        zone: "Zone 2",
      },
      {
        id: "3",
        name: "Carlos Mendoza",
        role: "Rescue Coordinator",
        contact: "0919-345-6789",
        zone: "Zone 3",
      },
    ]
    saveToStorage(STORAGE_KEYS.RESPONSE_TEAMS, defaultTeams)
  }

  // Initialize sample announcement if empty
  const announcements = getFromStorage<Announcement>(STORAGE_KEYS.ANNOUNCEMENTS)
  if (announcements.length === 0) {
    // NOTE: This imageUrl is a Base64 Data URL for a 1x1 transparent GIF. 
    // In a real scenario, the Admin component will generate a large Base64 string for the uploaded image.
    const sampleAnnouncement: Announcement = {
      id: "1",
      title: "Welcome to Barangay Matiao Community Portal",
      content:
        "Stay updated with the latest news, announcements, and services from your barangay. This portal provides transparency and easy access to important information for all residents.",
      category: "General",
      imageUrl: "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==",
      createdAt: new Date().toISOString(),
    }
    saveToStorage(STORAGE_KEYS.ANNOUNCEMENTS, [sampleAnnouncement])
  }

  // Initialize document types if empty
  const documentTypes = getFromStorage<DocumentType>(STORAGE_KEYS.DOCUMENT_TYPES)
  if (documentTypes.length === 0) {
    const defaultDocumentTypes: DocumentType[] = [
      {
        id: "1",
        name: "Birth Certificate",
        description: "A certificate issued by the barangay for the birth of a resident.",
        requirements: ["Valid ID of the applicant", "Certificate of Live Birth"],
        fee: 50,
        processingTime: "1-2 working days",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        name: "Barangay Clearance",
        description: "A clearance issued by the barangay for various purposes.",
        requirements: ["Valid ID of the applicant"],
        fee: 30,
        processingTime: "1 working day",
        createdAt: new Date().toISOString(),
      },
    ]
    saveToStorage(STORAGE_KEYS.DOCUMENT_TYPES, defaultDocumentTypes)
  }

  // Initialize document requests if empty
  const documentRequests = getFromStorage<DocumentRequest>(STORAGE_KEYS.DOCUMENT_REQUESTS)
  if (documentRequests.length === 0) {
    const defaultDocumentRequests: DocumentRequest[] = [
      {
        id: "1",
        documentTypeId: "1",
        documentTypeName: "Birth Certificate",
        applicantName: "John Doe",
        contactNumber: "0912-345-6789",
        purokArea: "Purok 1",
        uploadedDocuments: ["birth_certificate.pdf"],
        status: "pending",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        documentTypeId: "2",
        documentTypeName: "Barangay Clearance",
        applicantName: "Jane Smith",
        contactNumber: "0913-456-7890",
        purokArea: "Purok 2",
        uploadedDocuments: ["valid_id.jpg"],
        status: "pending",
        createdAt: new Date().toISOString(),
      },
    ]
    saveToStorage(STORAGE_KEYS.DOCUMENT_REQUESTS, defaultDocumentRequests)
  }
}

// Admin authentication
export function checkAdminAuth(): boolean {
  const session = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION)
  if (!session) return false

  try {
    const parsed: AdminSession = JSON.parse(session)
    return parsed.isAuthenticated
  } catch {
    return false
  }
}

export function setAdminAuth(isAuthenticated: boolean): void {
  const session: AdminSession = {
    isAuthenticated,
    loginTime: new Date().toISOString(),
  }
  localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(session))
}

export function clearAdminAuth(): void {
  localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION)
}