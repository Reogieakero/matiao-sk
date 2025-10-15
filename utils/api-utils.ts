// utils/api-utils.ts (Renamed from local-storage-utils.ts)

import { generateId } from "@/lib/utils" 

// localStorage keys (kept for all non-Announcement data)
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

// Type definitions remain the same
export interface Announcement {
  id: string
  title: string
  content: string
  category?: string
  imageUrl?: string
  createdAt: string
}

// =========================================================================
// NEW API-BASED ANNOUNCEMENT FUNCTIONS
// =========================================================================

const ANNOUNCEMENT_API_URL = '/api/announcements';

export async function getAnnouncementsFromAPI(): Promise<Announcement[]> {
    const response = await fetch(ANNOUNCEMENT_API_URL);
    if (!response.ok) {
        throw new Error("Failed to fetch announcements from API.");
    }
    return response.json();
}

export async function addAnnouncementToAPI(announcement: Omit<Announcement, 'id' | 'createdAt'>): Promise<Announcement> {
    const response = await fetch(ANNOUNCEMENT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(announcement),
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create announcement via API: ${errorText}`);
    }
    return response.json();
}

export async function updateAnnouncementInAPI(id: string, updates: Partial<Announcement>): Promise<Announcement> {
    const response = await fetch(`${ANNOUNCEMENT_API_URL}?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update announcement via API: ${errorText}`);
    }
    return response.json();
}

export async function deleteAnnouncementFromAPI(id: string): Promise<void> {
    const response = await fetch(`${ANNOUNCEMENT_API_URL}?id=${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to delete announcement via API: ${errorText}`);
    }
}


// =========================================================================
// OLD LOCAL STORAGE FUNCTIONS (Re-implemented for other modules)
// =========================================================================

// Generic function to retrieve data (uses localStorage)
export function getFromStorage<T>(key: keyof typeof STORAGE_KEYS): T[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : []
}

// Generic function to save data (uses localStorage)
export function saveToStorage<T>(key: keyof typeof STORAGE_KEYS, data: T[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data))
  }
}

// Generic function to add an item (uses localStorage)
export function addToStorage<T extends { id: string, createdAt: string }>(key: keyof typeof STORAGE_KEYS, item: Omit<T, 'id' | 'createdAt'>): void {
  const currentData = getFromStorage<T>(key)
  const newItem: T = {
    ...item,
    id: generateId(),
    createdAt: new Date().toISOString(),
  } as T
  currentData.push(newItem)
  saveToStorage(key, currentData)
}

// Generic function to update an item (uses localStorage)
export function updateInStorage<T extends { id: string }>(key: keyof typeof STORAGE_KEYS, id: string, updates: Partial<T>): void {
  const currentData = getFromStorage<T>(key)
  const index = currentData.findIndex((item) => item.id === id)
  if (index !== -1) {
    currentData[index] = { ...currentData[index], ...updates }
    saveToStorage(key, currentData)
  }
}

// Generic function to delete an item (uses localStorage)
export function deleteFromStorage(key: keyof typeof STORAGE_KEYS, id: string): void {
  let currentData = getFromStorage<any>(key)
  currentData = currentData.filter((item: any) => item.id !== id)
  saveToStorage(key, currentData)
}

// Initializer 
export function initializeDefaultData(): void {
  // Logic for initializing other local data (Reports, Officials, etc.) goes here.
}

// Admin authentication
export function checkAdminAuth(): boolean {
  if (typeof window === 'undefined') return false
  const session = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION)
  if (!session) return false

  try {
    const parsed: { isAuthenticated: boolean } = JSON.parse(session)
    return parsed.isAuthenticated
  } catch {
    return false
  }
}

export function setAdminAuth(isAuthenticated: boolean): void {
  if (typeof window !== 'undefined') {
    const session = {
        isAuthenticated,
        loginTime: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(session))
  }
}