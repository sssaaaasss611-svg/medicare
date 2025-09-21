"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import { Clock, Plus, Bell, CheckCircle, AlertCircle, Calendar, Pill, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function MedicationsPage() {
  // Mock data - will be replaced with real data when Supabase is connected
  const medications = [
    {
      id: 1,
      name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      times: ["08:00"],
      prescribedBy: "Dr. Sarah Johnson",
      startDate: "2024-12-01",
      endDate: null,
      instructions: "Take with food",
      status: "active",
      adherence: 95,
      nextDose: "2025-01-15T08:00:00",
      condition: "Hypertension",
    },
    {
      id: 2,
      name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      times: ["08:00", "20:00"],
      prescribedBy: "Dr. Michael Chen",
      startDate: "2024-11-15",
      endDate: null,
      instructions: "Take with meals",
      status: "active",
      adherence: 88,
      nextDose: "2025-01-15T20:00:00",
      condition: "Type 2 Diabetes",
    },
    {
      id: 3,
      name: "Vitamin D3",
      dosage: "1000 IU",
      frequency: "Once daily",
      times: ["09:00"],
      prescribedBy: "Dr. Sarah Johnson",
      startDate: "2024-10-01",
      endDate: null,
      instructions: "Take with breakfast",
      status: "active",
      adherence: 92,
      nextDose: "2025-01-16T09:00:00",
      condition: "Vitamin D Deficiency",
    },
    {
      id: 4,
      name: "Amoxicillin",
      dosage: "500mg",
      frequency: "Three times daily",
      times: ["08:00", "14:00", "20:00"],
      prescribedBy: "Dr. Emily Rodriguez",
      startDate: "2025-01-10",
      endDate: "2025-01-20",
      instructions: "Complete full course",
      status: "active",
      adherence: 100,
      nextDose: "2025-01-15T14:00:00",
      condition: "Bacterial Infection",
    },
  ]

  const todayReminders = [
    {
      id: 1,
      medicationId: 1,
      name: "Lisinopril",
      dosage: "10mg",
      time: "08:00",
      status: "taken",
      takenAt: "2025-01-15T08:15:00",
    },
    {
      id: 2,
      medicationId: 2,
      name: "Metformin",
      dosage: "500mg",
      time: "08:00",
      status: "taken",
      takenAt: "2025-01-15T08:30:00",
    },
    {
      id: 3,
      medicationId: 2,
      name: "Metformin",
      dosage: "500mg",
      time: "20:00",
      status: "due-soon",
      takenAt: null,
    },
    {
      id: 4,
      medicationId: 4,
      name: "Amoxicillin",
      dosage: "500mg",
      time: "14:00",
      status: "due-soon",
      takenAt: null,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "paused":
        return "secondary"
      case "completed":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const getReminderStatusColor = (status: string) => {
    switch (status) {
      case "taken":
        return "secondary"
      case "due-soon":
        return "destructive"
      case "missed":
        return "destructive"
      case "scheduled":
        return "outline"
      default:
        return "outline"
    }
  }

  const getAdherenceColor = (adherence: number) => {
    if (adherence >= 90) return "text-green-600"
    if (adherence >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Medications</h1>
            <p className="text-muted-foreground">Manage your medications and track your adherence</p>
          </div>
          <Link href="/medications/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Medication
            </Button>
          </Link>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Medications</CardTitle>
              <Pill className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{medications.filter((m) => m.status === "active").length}</div>
              <p className="text-xs text-muted-foreground">Currently prescribed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Doses</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {todayReminders.filter((r) => r.status === "taken").length}/{todayReminders.length}
              </div>
              <p className="text-xs text-muted-foreground">Taken today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Adherence Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">94%</div>
              <Progress value={94} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">Last 30 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Due Soon</CardTitle>
              <Bell className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {todayReminders.filter((r) => r.status === "due-soon").length}
              </div>
              <p className="text-xs text-muted-foreground">Next 2 hours</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList>
            <TabsTrigger value="today">Today's Schedule</TabsTrigger>
            <TabsTrigger value="medications">All Medications</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Today's Schedule */}
          <TabsContent value="today" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Today's Medication Schedule
                </CardTitle>
                <CardDescription>Track your medication doses for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todayReminders.map((reminder) => (
                    <div
                      key={reminder.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Pill className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {reminder.name} {reminder.dosage}
                          </h3>
                          <p className="text-sm text-muted-foreground">Scheduled for {reminder.time}</p>
                          {reminder.takenAt && (
                            <p className="text-xs text-green-600">
                              Taken at {new Date(reminder.takenAt).toLocaleTimeString()}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={getReminderStatusColor(reminder.status)}>
                          {reminder.status === "taken" && <CheckCircle className="h-3 w-3 mr-1" />}
                          {reminder.status === "due-soon" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {reminder.status.replace("-", " ")}
                        </Badge>
                        {reminder.status !== "taken" && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark Taken
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* All Medications */}
          <TabsContent value="medications" className="space-y-4">
            {medications.map((medication) => (
              <Card key={medication.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Pill className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">
                            {medication.name} {medication.dosage}
                          </h3>
                          <Badge variant={getStatusColor(medication.status)}>{medication.status}</Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                          <div>
                            <p>
                              <strong>Frequency:</strong> {medication.frequency}
                            </p>
                            <p>
                              <strong>Times:</strong> {medication.times.join(", ")}
                            </p>
                            <p>
                              <strong>Condition:</strong> {medication.condition}
                            </p>
                          </div>
                          <div>
                            <p>
                              <strong>Prescribed by:</strong> {medication.prescribedBy}
                            </p>
                            <p>
                              <strong>Started:</strong> {medication.startDate}
                            </p>
                            {medication.endDate && (
                              <p>
                                <strong>Ends:</strong> {medication.endDate}
                              </p>
                            )}
                          </div>
                        </div>
                        {medication.instructions && (
                          <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm">
                              <strong>Instructions:</strong> {medication.instructions}
                            </p>
                          </div>
                        )}
                        <div className="mt-3 flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">Adherence:</span>
                            <span className={`text-sm font-bold ${getAdherenceColor(medication.adherence)}`}>
                              {medication.adherence}%
                            </span>
                          </div>
                          <Progress value={medication.adherence} className="flex-1 max-w-32" />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        History
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* History */}
          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Medication History</CardTitle>
                <CardDescription>Your medication adherence over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Adherence Analytics</h3>
                  <p className="text-muted-foreground">
                    Detailed medication history and adherence analytics will be available here
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
