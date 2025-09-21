"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Navigation } from "@/components/navigation"
import {
  Shield,
  Phone,
  AlertTriangle,
  Heart,
  Plus,
  Edit,
  Trash2,
  Copy,
  QrCode,
  Download,
  User,
  MapPin,
  Clock,
} from "lucide-react"
import Link from "next/link"

export default function EmergencyPage() {
  const [emergencyMode, setEmergencyMode] = useState(false)

  // Mock data - will be replaced with real data when Supabase is connected
  const emergencyContacts = [
    {
      id: 1,
      name: "Sarah Johnson",
      relationship: "Spouse",
      phone: "(555) 123-4567",
      email: "sarah.johnson@email.com",
      isPrimary: true,
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      relationship: "Primary Care Physician",
      phone: "(555) 987-6543",
      email: "dr.chen@citymedical.com",
      isPrimary: false,
    },
    {
      id: 3,
      name: "Emily Johnson",
      relationship: "Daughter",
      phone: "(555) 456-7890",
      email: "emily.johnson@email.com",
      isPrimary: false,
    },
  ]

  const medicalAlerts = [
    {
      id: 1,
      type: "Allergy",
      condition: "Penicillin Allergy",
      severity: "severe",
      description: "Severe allergic reaction to penicillin and related antibiotics",
      dateAdded: "2024-01-15",
    },
    {
      id: 2,
      type: "Condition",
      condition: "Type 2 Diabetes",
      severity: "moderate",
      description: "Managed with Metformin, monitor blood sugar levels",
      dateAdded: "2024-01-10",
    },
    {
      id: 3,
      type: "Medication",
      condition: "Blood Thinner",
      severity: "high",
      description: "Currently taking Warfarin - bleeding risk",
      dateAdded: "2024-01-05",
    },
  ]

  const emergencyInfo = {
    bloodType: "A+",
    organDonor: true,
    emergencyId: "MP-2025-001234",
    lastUpdated: "2025-01-15",
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "severe":
        return "destructive"
      case "high":
        return "destructive"
      case "moderate":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "severe":
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "moderate":
        return <Heart className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Emergency Access</h1>
            <p className="text-muted-foreground">Manage emergency contacts and critical health information</p>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant={emergencyMode ? "destructive" : "outline"}
              onClick={() => setEmergencyMode(!emergencyMode)}
            >
              <Shield className="h-4 w-4 mr-2" />
              {emergencyMode ? "Exit Emergency Mode" : "Emergency Mode"}
            </Button>
            <Button>
              <QrCode className="h-4 w-4 mr-2" />
              Generate QR Code
            </Button>
          </div>
        </div>

        {/* Emergency Mode Alert */}
        {emergencyMode && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              Emergency Mode Active - Critical health information is now visible for first responders
            </AlertDescription>
          </Alert>
        )}

        {/* Emergency Quick Access */}
        {emergencyMode && (
          <div className="mb-8 p-6 bg-red-50 border-2 border-red-200 rounded-lg">
            <h2 className="text-xl font-bold text-red-800 mb-4">EMERGENCY INFORMATION</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-red-700 mb-2">Patient Information</h3>
                <p className="text-sm">
                  <strong>Name:</strong> John Doe
                </p>
                <p className="text-sm">
                  <strong>DOB:</strong> January 15, 1980
                </p>
                <p className="text-sm">
                  <strong>Blood Type:</strong> {emergencyInfo.bloodType}
                </p>
                <p className="text-sm">
                  <strong>Emergency ID:</strong> {emergencyInfo.emergencyId}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-red-700 mb-2">Primary Emergency Contact</h3>
                <p className="text-sm">
                  <strong>{emergencyContacts[0].name}</strong> ({emergencyContacts[0].relationship})
                </p>
                <p className="text-sm">{emergencyContacts[0].phone}</p>
                <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-700">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>
        )}

        <Tabs defaultValue="contacts" className="space-y-6">
          <TabsList>
            <TabsTrigger value="contacts">Emergency Contacts</TabsTrigger>
            <TabsTrigger value="alerts">Medical Alerts</TabsTrigger>
            <TabsTrigger value="info">Emergency Info</TabsTrigger>
            <TabsTrigger value="access">Quick Access</TabsTrigger>
          </TabsList>

          {/* Emergency Contacts */}
          <TabsContent value="contacts" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Emergency Contacts</h2>
                <p className="text-muted-foreground">People to contact in case of emergency</p>
              </div>
              <Link href="/emergency/contacts/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Contact
                </Button>
              </Link>
            </div>

            {emergencyContacts.map((contact) => (
              <Card key={contact.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">{contact.name}</h3>
                          {contact.isPrimary && <Badge variant="default">Primary</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{contact.relationship}</p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{contact.phone}</span>
                            <Button variant="outline" size="sm">
                              <Phone className="h-3 w-3 mr-1" />
                              Call
                            </Button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">{contact.email}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Medical Alerts */}
          <TabsContent value="alerts" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Medical Alerts</h2>
                <p className="text-muted-foreground">Critical medical information for emergency responders</p>
              </div>
              <Link href="/emergency/alerts/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Alert
                </Button>
              </Link>
            </div>

            {medicalAlerts.map((alert) => (
              <Card key={alert.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                        {getSeverityIcon(alert.severity)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-foreground">{alert.condition}</h3>
                          <Badge variant={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                          <Badge variant="outline">{alert.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          Added on {alert.dateAdded}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Emergency Info */}
          <TabsContent value="info" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Emergency Information</CardTitle>
                <CardDescription>Critical information for emergency responders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Blood Type</Label>
                      <div className="text-2xl font-bold text-primary">{emergencyInfo.bloodType}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Organ Donor</Label>
                      <div className="text-lg">
                        {emergencyInfo.organDonor ? (
                          <Badge variant="secondary">Yes</Badge>
                        ) : (
                          <Badge variant="outline">No</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Emergency ID</Label>
                      <div className="flex items-center gap-2">
                        <code className="text-sm bg-muted px-2 py-1 rounded">{emergencyInfo.emergencyId}</code>
                        <Button variant="outline" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Last Updated</Label>
                      <div className="text-sm text-muted-foreground">{emergencyInfo.lastUpdated}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <Button>
                    <Edit className="h-4 w-4 mr-2" />
                    Update Information
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Emergency Card</CardTitle>
                <CardDescription>Downloadable emergency information card</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 border-2 border-dashed border-border rounded-lg text-center">
                  <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Digital Emergency Card</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Download a wallet-sized card with your emergency information
                  </p>
                  <div className="flex justify-center gap-2">
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button variant="outline">
                      <QrCode className="h-4 w-4 mr-2" />
                      Generate QR Code
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quick Access */}
          <TabsContent value="access" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Access Features</CardTitle>
                <CardDescription>Emergency access tools and shortcuts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                    <Phone className="h-6 w-6" />
                    <span>Call 911</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                    <MapPin className="h-6 w-6" />
                    <span>Share Location</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                    <Heart className="h-6 w-6" />
                    <span>Medical ID</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                    <Shield className="h-6 w-6" />
                    <span>Emergency Mode</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Emergency Instructions</CardTitle>
                <CardDescription>What to do in case of emergency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-2">In Case of Emergency:</h4>
                    <ol className="text-sm text-red-700 space-y-1 list-decimal list-inside">
                      <li>Call 911 immediately</li>
                      <li>Activate Emergency Mode in this app</li>
                      <li>Show your Medical ID to first responders</li>
                      <li>Contact your primary emergency contact</li>
                    </ol>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">For First Responders:</h4>
                    <p className="text-sm text-blue-700">
                      This patient uses MediPulse for health management. Emergency information is available through the
                      Emergency Mode or QR code scan.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={className}>{children}</label>
}
