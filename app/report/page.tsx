"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileUpload } from "@/components/file-upload"
import { addToStorage, STORAGE_KEYS, type Report } from "@/utils/local-storage-utils"
import { FileText, CheckCircle } from "lucide-react"

export default function ReportPage() {
  const [formData, setFormData] = useState({
    name: "",
    reportType: "",
    description: "",
    imageUrl: "",
    contactNumber: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const report: Report = {
      id: Date.now().toString(),
      name: formData.name,
      reportType: formData.reportType,
      description: formData.description,
      imageUrl: formData.imageUrl,
      contactNumber: formData.contactNumber,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    addToStorage(STORAGE_KEYS.REPORTS, report)

    setIsSubmitted(true)
    setIsSubmitting(false)

    setTimeout(() => {
      setFormData({ name: "", reportType: "", description: "", imageUrl: "", contactNumber: "" })
      setIsSubmitted(false)
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <Card className="border-success">
          <CardContent className="py-12 text-center">
            <CheckCircle size={64} className="mx-auto mb-4 text-success" />
            <h2 className="text-2xl font-bold mb-2 text-foreground">Report Submitted Successfully!</h2>
            <p className="text-muted-foreground">
              Thank you for your report. The barangay office will review it and take appropriate action.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10 text-warning">
            <FileText size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Report an Issue</h1>
            <p className="text-muted-foreground">Submit your concerns or suggestions to the barangay office</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>Report Form</CardTitle>
          <CardDescription>
            Please provide detailed information about your report or suggestion. All submissions are reviewed by
            barangay officials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name *</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactNumber">Contact Number *</Label>
              <Input
                id="contactNumber"
                type="tel"
                placeholder="09XX-XXX-XXXX"
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                required
              />
              <p className="text-xs text-muted-foreground">
                Your contact number so responders can reach you if needed.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reportType">Report Type *</Label>
              <Select
                value={formData.reportType}
                onValueChange={(value) => setFormData({ ...formData, reportType: value })}
                required
              >
                <SelectTrigger id="reportType">
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Infrastructure">Infrastructure Issue</SelectItem>
                  <SelectItem value="Public Safety">Public Safety</SelectItem>
                  <SelectItem value="Health & Sanitation">Health & Sanitation</SelectItem>
                  <SelectItem value="Noise Complaint">Noise Complaint</SelectItem>
                  <SelectItem value="Suggestion">Suggestion</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Please provide detailed information about your report or suggestion..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={6}
                className="resize-y"
                required
              />
            </div>

            <FileUpload
              label="Upload Photo of Issue (Required)"
              description="Please attach a photo to verify the issue and help us respond appropriately."
              value={formData.imageUrl}
              onChange={(url) => setFormData({ ...formData, imageUrl: url })}
              required
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
