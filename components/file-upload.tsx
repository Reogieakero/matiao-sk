"use client"

import type React from "react"

import { useState, useRef, type DragEvent } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Upload, X, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  label: string
  value: string
  onChange: (url: string) => void
  accept?: string
  className?: string
  required?: boolean
  description?: string
}

export function FileUpload({
  label,
  value,
  onChange,
  accept = "image/*",
  className,
  required,
  description,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file)
    onChange(url)
  }

  const handleRemove = () => {
    onChange("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      <Label>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}

      {value ? (
        <div className="relative">
          <div className="relative h-48 w-full rounded-lg border bg-muted overflow-hidden">
            <img src={value || "/placeholder.svg"} alt="Preview" className="h-full w-full object-cover" />
          </div>
          <Button
            type="button"
            size="sm"
            variant="destructive"
            className="absolute top-2 right-2"
            onClick={handleRemove}
          >
            <X size={16} className="mr-1" />
            Remove
          </Button>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center h-48 w-full rounded-lg border-2 border-dashed transition-colors cursor-pointer",
            isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
          )}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
            required={required}
          />
          <ImageIcon size={48} className="mb-4 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground mb-1">
            {isDragging ? "Drop file here" : "Click to upload or drag and drop"}
          </p>
          <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
          <Button type="button" size="sm" variant="secondary" className="mt-4">
            <Upload size={16} className="mr-2" />
            Choose File
          </Button>
        </div>
      )}
    </div>
  )
}
