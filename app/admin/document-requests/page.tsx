"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FileText, User, Phone, MapPin, Calendar, CheckCircle, XCircle, Eye } from "lucide-react"
import { getFromStorage, updateInStorage, type DocumentRequest, STORAGE_KEYS } from "@/utils/local-storage-utils"

export default function DocumentRequestsPage() {
  const [requests, setRequests] = useState<DocumentRequest[]>([])
  const [selectedRequest, setSelectedRequest] = useState<DocumentRequest | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("pending")

  useEffect(() => {
    loadRequests()
  }, [])

  const loadRequests = () => {
    const allRequests = getFromStorage<DocumentRequest>(STORAGE_KEYS.DOCUMENT_REQUESTS)
    setRequests(allRequests)
  }

  const handleApprove = (request: DocumentRequest) => {
    if (confirm(`Approve application for ${request.applicantName}?`)) {
      updateInStorage<DocumentRequest>(STORAGE_KEYS.DOCUMENT_REQUESTS, request.id, {
        status: "approved",
        processedAt: new Date().toISOString(),
      })
      loadRequests()
      setIsDialogOpen(false)
    }
  }

  const handleReject = (request: DocumentRequest) => {
    const remarks = prompt("Enter reason for rejection (optional):")
    if (remarks !== null) {
      updateInStorage<DocumentRequest>(STORAGE_KEYS.DOCUMENT_REQUESTS, request.id, {
        status: "rejected",
        remarks: remarks || "Application rejected",
        processedAt: new Date().toISOString(),
      })
      loadRequests()
      setIsDialogOpen(false)
    }
  }

  const viewDetails = (request: DocumentRequest) => {
    setSelectedRequest(request)
    setIsDialogOpen(true)
  }

  const getStatusBadge = (status: DocumentRequest["status"]) => {
    const variants = {
      pending: "default",
      approved: "default",
      rejected: "destructive",
    } as const

    const colors = {
      pending: "bg-yellow-500 hover:bg-yellow-600",
      approved: "bg-green-500 hover:bg-green-600",
      rejected: "",
    }

    return (
      <Badge variant={variants[status]} className={status !== "rejected" ? colors[status] : ""}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const filteredRequests = requests.filter((req) => req.status === activeTab)

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Document Requests</h1>
          <p className="mt-2 text-muted-foreground">Review and process document applications from residents</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{requests.filter((r) => r.status === "pending").length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {requests.filter((r) => r.status === "approved").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {requests.filter((r) => r.status === "rejected").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            <div className="grid gap-4">
              {filteredRequests.map((request) => (
                <Card key={request.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <h3 className="font-semibold text-lg">{request.documentTypeName}</h3>
                          {getStatusBadge(request.status)}
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User className="h-4 w-4" />
                            <span>{request.applicantName}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="h-4 w-4" />
                            <span>{request.contactNumber}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{request.purokArea}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(request.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        {request.remarks && (
                          <p className="text-sm text-muted-foreground">
                            <strong>Remarks:</strong> {request.remarks}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2 ml-4">
                        <Button variant="outline" size="sm" onClick={() => viewDetails(request)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        {request.status === "pending" && (
                          <>
                            <Button
                              variant="default"
                              size="sm"
                              onClick={() => handleApprove(request)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Approve
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleReject(request)}>
                              <XCircle className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredRequests.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No {activeTab} requests found.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* View Details Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Application Details</DialogTitle>
            </DialogHeader>
            {selectedRequest && (
              <div className="space-y-6 mt-4">
                <div>
                  <h3 className="font-semibold mb-2">Document Type</h3>
                  <p className="text-muted-foreground">{selectedRequest.documentTypeName}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="font-semibold mb-2">Applicant Name</h3>
                    <p className="text-muted-foreground">{selectedRequest.applicantName}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Contact Number</h3>
                    <p className="text-muted-foreground">{selectedRequest.contactNumber}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Purok/Area</h3>
                    <p className="text-muted-foreground">{selectedRequest.purokArea}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Status</h3>
                    {getStatusBadge(selectedRequest.status)}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Uploaded Documents</h3>
                  <div className="grid gap-2">
                    {selectedRequest.uploadedDocuments.map((doc, index) => (
                      <a
                        key={index}
                        href={doc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 bg-muted rounded-md hover:bg-muted/80 transition-colors"
                      >
                        <FileText className="h-4 w-4" />
                        <span className="text-sm">Document {index + 1}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 text-sm text-muted-foreground">
                  <div>
                    <strong>Applied:</strong> {new Date(selectedRequest.createdAt).toLocaleString()}
                  </div>
                  {selectedRequest.processedAt && (
                    <div>
                      <strong>Processed:</strong> {new Date(selectedRequest.processedAt).toLocaleString()}
                    </div>
                  )}
                </div>

                {selectedRequest.status === "pending" && (
                  <div className="flex gap-2 pt-4 border-t">
                    <Button
                      onClick={() => handleApprove(selectedRequest)}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve Application
                    </Button>
                    <Button onClick={() => handleReject(selectedRequest)} variant="destructive" className="flex-1">
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject Application
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
