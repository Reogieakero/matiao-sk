"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Edit, Trash2, FileText } from "lucide-react"
import {
  getFromStorage,
  addToStorage,
  updateInStorage,
  deleteFromStorage,
  type DocumentType,
  STORAGE_KEYS,
} from "@/utils/local-storage-utils"

export default function DocumentTypesPage() {
  const [documentTypes, setDocumentTypes] = useState<DocumentType[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingDocument, setEditingDocument] = useState<DocumentType | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    requirements: [""],
    fee: 0,
    processingTime: "",
  })

  useEffect(() => {
    loadDocumentTypes()
  }, [])

  const loadDocumentTypes = () => {
    const types = getFromStorage<DocumentType>(STORAGE_KEYS.DOCUMENT_TYPES)
    setDocumentTypes(types)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const filteredRequirements = formData.requirements.filter((req) => req.trim() !== "")

    if (editingDocument) {
      updateInStorage<DocumentType>(STORAGE_KEYS.DOCUMENT_TYPES, editingDocument.id, {
        ...formData,
        requirements: filteredRequirements,
      })
    } else {
      const newDocumentType: DocumentType = {
        id: Date.now().toString(),
        ...formData,
        requirements: filteredRequirements,
        createdAt: new Date().toISOString(),
      }
      addToStorage(STORAGE_KEYS.DOCUMENT_TYPES, newDocumentType)
    }

    loadDocumentTypes()
    resetForm()
  }

  const handleEdit = (doc: DocumentType) => {
    setEditingDocument(doc)
    setFormData({
      name: doc.name,
      description: doc.description,
      requirements: doc.requirements,
      fee: doc.fee,
      processingTime: doc.processingTime,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this document type?")) {
      deleteFromStorage(STORAGE_KEYS.DOCUMENT_TYPES, id)
      loadDocumentTypes()
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      requirements: [""],
      fee: 0,
      processingTime: "",
    })
    setEditingDocument(null)
    setIsDialogOpen(false)
  }

  const addRequirement = () => {
    setFormData({
      ...formData,
      requirements: [...formData.requirements, ""],
    })
  }

  const updateRequirement = (index: number, value: string) => {
    const newRequirements = [...formData.requirements]
    newRequirements[index] = value
    setFormData({ ...formData, requirements: newRequirements })
  }

  const removeRequirement = (index: number) => {
    setFormData({
      ...formData,
      requirements: formData.requirements.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Document Types Management</h1>
            <p className="mt-2 text-muted-foreground">Manage available document types and their requirements</p>
          </div>
          <Dialog
            open={isDialogOpen}
            onOpenChange={(open) => {
              setIsDialogOpen(open)
              if (!open) resetForm()
            }}
          >
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Document Type
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingDocument ? "Edit Document Type" : "Add New Document Type"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                <div>
                  <Label htmlFor="name">Document Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g., Barangay Clearance"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows={3}
                    placeholder="Brief description of the document"
                  />
                </div>

                <div>
                  <Label>Requirements *</Label>
                  <div className="space-y-2 mt-2">
                    {formData.requirements.map((req, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={req}
                          onChange={(e) => updateRequirement(index, e.target.value)}
                          placeholder={`Requirement ${index + 1}`}
                        />
                        {formData.requirements.length > 1 && (
                          <Button type="button" variant="outline" size="icon" onClick={() => removeRequirement(index)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addRequirement}
                    className="mt-2 bg-transparent"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Requirement
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fee">Processing Fee (₱) *</Label>
                    <Input
                      id="fee"
                      type="number"
                      min="0"
                      value={formData.fee}
                      onChange={(e) => setFormData({ ...formData, fee: Number(e.target.value) })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="processingTime">Processing Time *</Label>
                    <Input
                      id="processingTime"
                      value={formData.processingTime}
                      onChange={(e) => setFormData({ ...formData, processingTime: e.target.value })}
                      required
                      placeholder="e.g., 1-2 business days"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingDocument ? "Update Document Type" : "Create Document Type"}
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Document Types List */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {documentTypes.map((docType) => (
            <Card key={docType.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <FileText className="h-8 w-8 text-primary" />
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(docType)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(docType.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="mt-4">{docType.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{docType.description}</p>

                <div>
                  <p className="text-sm font-semibold mb-2">Requirements:</p>
                  <ul className="space-y-1">
                    {docType.requirements.map((req, index) => (
                      <li key={index} className="text-sm text-muted-foreground">
                        • {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Fee:</span>
                  <span className="font-semibold">₱{docType.fee}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Processing:</span>
                  <span className="font-semibold">{docType.processingTime}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {documentTypes.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No document types created yet.</p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create First Document Type
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
