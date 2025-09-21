"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import { FileText, Search, Filter, Download, Eye, Plus, Calendar, User, Building, Stethoscope } from "lucide-react"
import Link from "next/link"

export default function HealthRecordsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Mock data - will be replaced with real data when Supabase is connected
  const healthRecords = [
    {
      id: 1,
      title: "Annual Physical Exam",
      type: "Visit Summary",
      category: "checkup",
      date: "2025-01-10",
      doctor: "Dr. Sarah Johnson",
      facility: "City Medical Center",
      status: "completed",
      summary: "Routine annual checkup with normal results",
      attachments: ["blood_work.pdf", "vitals_chart.pdf"],
    },
    {
      id: 2,
      title: "Blood Panel Results",
      type: "Lab Results",
      category: "lab",
      date: "2025-01-08",
      doctor: "Dr. Sarah Johnson",
      facility: "City Medical Center",
      status: "normal",
      summary: "Complete metabolic panel and lipid profile",
      attachments: ["lab_results.pdf"],
    },
    {
      id: 3,
      title: "Blood Pressure Medication",
      type: "Prescription",
      category: "prescription",
      date: "2025-01-05",
      doctor: "Dr. Michael Chen",
      facility: "Heart Care Clinic",
      status: "active",
      summary: "Lisinopril 10mg daily for hypertension",
      attachments: ["prescription.pdf"],
    },
    {
      id: 4,
      title: "Chest X-Ray",
      type: "Imaging",
      category: "imaging",
      date: "2024-12-20",
      doctor: "Dr. Emily Rodriguez",
      facility: "Radiology Associates",
      status: "normal",
      summary: "Routine chest imaging - no abnormalities detected",
      attachments: ["xray_report.pdf", "xray_images.dcm"],
    },
    {
      id: 5,
      title: "Cardiology Consultation",
      type: "Specialist Visit",
      category: "specialist",
      date: "2024-12-15",
      doctor: "Dr. Robert Kim",
      facility: "Heart Specialists Group",
      status: "completed",
      summary: "Follow-up for hypertension management",
      attachments: ["consultation_notes.pdf"],
    },
  ]

  const categories = [
    { value: "all", label: "All Records" },
    { value: "checkup", label: "Checkups" },
    { value: "lab", label: "Lab Results" },
    { value: "prescription", label: "Prescriptions" },
    { value: "imaging", label: "Imaging" },
    { value: "specialist", label: "Specialist Visits" },
  ]

  const filteredRecords = healthRecords.filter((record) => {
    const matchesSearch =
      record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.facility.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || record.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "secondary"
      case "active":
        return "default"
      case "completed":
        return "secondary"
      case "pending":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Lab Results":
        return <Stethoscope className="h-4 w-4" />
      case "Prescription":
        return <FileText className="h-4 w-4" />
      case "Imaging":
        return <Eye className="h-4 w-4" />
      case "Visit Summary":
        return <User className="h-4 w-4" />
      case "Specialist Visit":
        return <Building className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Health Records</h1>
            <p className="text-muted-foreground">Manage and view your medical documents and health information</p>
          </div>
          <Link href="/records/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Record
            </Button>
          </Link>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search records, doctors, or facilities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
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
          </CardContent>
        </Card>

        {/* Records List */}
        <Tabs defaultValue="list" className="space-y-6">
          <TabsList>
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="timeline">Timeline View</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-4">
            {filteredRecords.map((record) => (
              <Card key={record.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        {getTypeIcon(record.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-foreground">{record.title}</h3>
                          <Badge variant={getStatusColor(record.status)}>{record.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{record.summary}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {record.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {record.doctor}
                          </div>
                          <div className="flex items-center gap-1">
                            <Building className="h-4 w-4" />
                            {record.facility}
                          </div>
                        </div>
                        {record.attachments.length > 0 && (
                          <div className="mt-3">
                            <p className="text-sm font-medium text-foreground mb-2">Attachments:</p>
                            <div className="flex flex-wrap gap-2">
                              {record.attachments.map((attachment, index) => (
                                <Badge key={index} variant="outline" className="cursor-pointer hover:bg-muted">
                                  <FileText className="h-3 w-3 mr-1" />
                                  {attachment}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

              {filteredRecords.map((record, index) => (
                <div key={record.id} className="relative flex items-start gap-6 pb-8">
                  {/* Timeline dot */}
                  <div className="w-4 h-4 rounded-full bg-primary border-4 border-background relative z-10"></div>

                  <Card className="flex-1">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{record.title}</CardTitle>
                          <Badge variant={getStatusColor(record.status)}>{record.status}</Badge>
                        </div>
                        <span className="text-sm text-muted-foreground">{record.date}</span>
                      </div>
                      <CardDescription>
                        {record.type} • {record.doctor} • {record.facility}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{record.summary}</p>
                      {record.attachments.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {record.attachments.map((attachment, attachIndex) => (
                            <Badge key={attachIndex} variant="outline" className="cursor-pointer hover:bg-muted">
                              <FileText className="h-3 w-3 mr-1" />
                              {attachment}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {filteredRecords.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No records found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || selectedCategory !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Start by adding your first health record"}
              </p>
              <Link href="/records/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Record
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
