"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import { ArrowLeft, Upload, FileText, User } from "lucide-react"
import Link from "next/link"

export default function NewRecordPage() {
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    category: "",
    date: "",
    doctor: "",
    facility: "",
    summary: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement record creation logic when Supabase is connected
    console.log("New record:", formData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const recordTypes = [
    { value: "visit", label: "Visit Summary" },
    { value: "lab", label: "Lab Results" },
    { value: "prescription", label: "Prescription" },
    { value: "imaging", label: "Imaging" },
    { value: "specialist", label: "Specialist Visit" },
    { value: "vaccination", label: "Vaccination" },
    { value: "procedure", label: "Medical Procedure" },
    { value: "other", label: "Other" },
  ]

  const categories = [
    { value: "checkup", label: "Routine Checkup" },
    { value: "lab", label: "Laboratory" },
    { value: "prescription", label: "Prescription" },
    { value: "imaging", label: "Imaging/Radiology" },
    { value: "specialist", label: "Specialist Care" },
    { value: "emergency", label: "Emergency Care" },
    { value: "preventive", label: "Preventive Care" },
    { value: "chronic", label: "Chronic Condition" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/records">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Records
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add Health Record</h1>
            <p className="text-muted-foreground">Create a new entry for your medical records</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Record Information
              </CardTitle>
              <CardDescription>Fill in the details about your medical record or document</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Record Title *</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Annual Physical Exam, Blood Test Results"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="type">Record Type *</Label>
                      <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select record type" />
                        </SelectTrigger>
                        <SelectContent>
                          {recordTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange("date", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Healthcare Provider Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Healthcare Provider
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="doctor">Doctor/Provider</Label>
                      <Input
                        id="doctor"
                        placeholder="e.g., Dr. Sarah Johnson"
                        value={formData.doctor}
                        onChange={(e) => handleInputChange("doctor", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="facility">Medical Facility</Label>
                      <Input
                        id="facility"
                        placeholder="e.g., City Medical Center"
                        value={formData.facility}
                        onChange={(e) => handleInputChange("facility", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Record Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Record Details
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="summary">Summary</Label>
                    <Textarea
                      id="summary"
                      placeholder="Brief summary of the visit, test results, or procedure"
                      value={formData.summary}
                      onChange={(e) => handleInputChange("summary", e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any additional notes, instructions, or observations"
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      rows={4}
                    />
                  </div>
                </div>

                {/* File Upload */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Upload className="h-5 w-5 text-primary" />
                    Attachments
                  </h3>

                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground mb-2">Drag and drop files here, or click to browse</p>
                    <p className="text-xs text-muted-foreground">
                      Supported formats: PDF, JPG, PNG, DOCX (Max 10MB per file)
                    </p>
                    <Button variant="outline" className="mt-4 bg-transparent">
                      Choose Files
                    </Button>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex items-center justify-end gap-4 pt-6 border-t border-border">
                  <Link href="/records">
                    <Button variant="outline">Cancel</Button>
                  </Link>
                  <Button type="submit">
                    <FileText className="h-4 w-4 mr-2" />
                    Save Record
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
