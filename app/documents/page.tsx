"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { FileText, Clock, CheckCircle2 } from "lucide-react"
import {
  getFromStorage,
  addToStorage,
  type DocumentType,
  type DocumentRequest,
  STORAGE_KEYS,
} from "@/utils/local-storage-utils"
import { FileUpload } from "@/components/file-upload"

export default function DocumentsPage() {
  const [documentTypes, setDocumentTypes] = useState<DocumentType[]>([])
  const [selectedDocument, setSelectedDocument] = useState<DocumentType | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    applicantName: "",
    contactNumber: "",
    purokArea: "",
    uploadedDocuments: [] as string[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    loadDocumentTypes()
  }, [])

  const loadDocumentTypes = () => {
    const types = getFromStorage<DocumentType>(STORAGE_KEYS.DOCUMENT_TYPES)
    setDocumentTypes(types)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDocument) return

    setIsSubmitting(true)

    const newRequest: DocumentRequest = {
      id: Date.now().toString(),
      documentTypeId: selectedDocument.id,
      documentTypeName: selectedDocument.name,
      applicantName: formData.applicantName,
      contactNumber: formData.contactNumber,
      purokArea: formData.purokArea,
      uploadedDocuments: formData.uploadedDocuments,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    addToStorage(STORAGE_KEYS.DOCUMENT_REQUESTS, newRequest)

    setTimeout(() => {
      setIsSubmitting(false)
      setIsDialogOpen(false)
      setFormData({
        applicantName: "",
        contactNumber: "",
        purokArea: "",
        uploadedDocuments: [],
      })
      alert("Application submitted successfully! You will be notified once processed.")
    }, 1000)
  }

  const handleFileUpload = (url: string) => {
    setFormData((prev) => ({
      ...prev,
      uploadedDocuments: [...prev.uploadedDocuments, url],
    }))
  }

  const removeDocument = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      uploadedDocuments: prev.uploadedDocuments.filter((_, i) => i !== index),
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Document Services</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Apply for barangay documents online. View requirements and submit your application.
          </p>
        </div>

        {/* Document Types Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {documentTypes.map((docType) => (
            <Card key={docType.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <FileText className="h-8 w-8 text-primary" />
                  <Badge variant="secondary" className="text-xs">
                    ₱{docType.fee}
                  </Badge>
                </div>
                <CardTitle className="mt-4">{docType.name}</CardTitle>
                <CardDescription>{docType.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Processing Time */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{docType.processingTime}</span>
                </div>

                {/* Requirements */}
                <div>
                  <h4 className="font-semibold text-sm mb-2">Requirements:</h4>
                  <ul className="space-y-1">
                    {docType.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Apply Button */}
                <Dialog
                  open={isDialogOpen && selectedDocument?.id === docType.id}
                  onOpenChange={(open) => {
                    setIsDialogOpen(open)
                    if (open) setSelectedDocument(docType)
                  }}
                >
                  <DialogTrigger asChild>
                    <Button className="w-full" onClick={() => setSelectedDocument(docType)}>
                      Apply Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Apply for {docType.name}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                      {/* Applicant Information */}
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="applicantName">Full Name *</Label>
                          <Input
                            id="applicantName"
                            value={formData.applicantName}
                            onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                            required
                            placeholder="Juan Dela Cruz"
                          />
                        </div>

                        <div>
                          <Label htmlFor="contactNumber">Contact Number *</Label>
                          <Input
                            id="contactNumber"
                            type="tel"
                            value={formData.contactNumber}
                            onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                            required
                            placeholder="0917-123-4567"
                          />
                        </div>

                        <div>
                          <Label htmlFor="purokArea">Purok/Area *</Label>
                          <Input
                            id="purokArea"
                            value={formData.purokArea}
                            onChange={(e) => setFormData({ ...formData, purokArea: e.target.value })}
                            required
                            placeholder="Purok 1"
                          />
                        </div>
                      </div>

                      {/* Document Upload */}
                      <div>
                        <Label>Upload Required Documents *</Label>
                        <p className="text-sm text-muted-foreground mb-2">
                          Please upload all required documents listed above
                        </p>
                        <FileUpload
                          onFileUpload={handleFileUpload}
                          accept="image/*,.pdf"
                          description="Upload images or PDF files"
                          required={formData.uploadedDocuments.length === 0}
                        />

                        {/* Uploaded Documents List */}
                        {formData.uploadedDocuments.length > 0 && (
                          <div className="mt-4 space-y-2">
                            <p className="text-sm font-medium">Uploaded Documents:</p>
                            {formData.uploadedDocuments.map((doc, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                                <span className="text-sm truncate flex-1">Document {index + 1}</span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeDocument(index)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  Remove
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Fee Information */}
                      <div className="p-4 bg-muted rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">Processing Fee:</span>
                          <span className="text-2xl font-bold text-primary">₱{docType.fee}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Payment will be collected upon document release
                        </p>
                      </div>

                      {/* Submit Button */}
                      <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>

        {documentTypes.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No document types available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  )
}
