"use client"

import { useEffect } from "react"
import { initializeDefaultData } from "@/utils/local-storage-utils"

export function InitializeData() {
  useEffect(() => {
    initializeDefaultData()
    initializeDocumentTypes()
  }, [])

  return null
}

function initializeDocumentTypes() {
  if (typeof window === "undefined") return

  const existingTypes = localStorage.getItem("barangay_document_types")
  if (!existingTypes || JSON.parse(existingTypes).length === 0) {
    const defaultDocumentTypes = [
      {
        id: "1",
        name: "Barangay Clearance",
        description: "Certificate of residency and good moral character",
        requirements: [
          "Valid ID (Original and Photocopy)",
          "Cedula (Community Tax Certificate)",
          "1x1 ID Picture (2 copies)",
          "Proof of Residency",
        ],
        fee: 50,
        processingTime: "1-2 business days",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        name: "Certificate of Indigency",
        description: "Certificate for low-income residents",
        requirements: [
          "Valid ID (Original and Photocopy)",
          "Proof of Residency",
          "Income Statement or Affidavit of No Income",
        ],
        fee: 0,
        processingTime: "1-2 business days",
        createdAt: new Date().toISOString(),
      },
      {
        id: "3",
        name: "Business Permit",
        description: "Permit to operate a business within the barangay",
        requirements: [
          "Valid ID (Original and Photocopy)",
          "DTI/SEC Registration",
          "Proof of Business Location",
          "Barangay Clearance",
        ],
        fee: 500,
        processingTime: "3-5 business days",
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem("barangay_document_types", JSON.stringify(defaultDocumentTypes))
  }
}
