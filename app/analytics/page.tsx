"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Navigation } from "@/components/navigation"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, TrendingDown, Activity, Heart, Pill, Calendar, Target, Award } from "lucide-react"
import { useState } from "react"

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")

  // Mock data - will be replaced with real data when Supabase is connected
  const healthScoreData = [
    { date: "2024-12-15", score: 78 },
    { date: "2024-12-20", score: 82 },
    { date: "2024-12-25", score: 79 },
    { date: "2024-12-30", score: 85 },
    { date: "2025-01-05", score: 88 },
    { date: "2025-01-10", score: 85 },
    { date: "2025-01-15", score: 92 },
  ]

  const medicationAdherenceData = [
    { date: "2024-12-15", adherence: 85 },
    { date: "2024-12-20", adherence: 92 },
    { date: "2024-12-25", adherence: 88 },
    { date: "2024-12-30", adherence: 95 },
    { date: "2025-01-05", adherence: 90 },
    { date: "2025-01-10", adherence: 94 },
    { date: "2025-01-15", adherence: 96 },
  ]

  const vitalSignsData = [
    { date: "2024-12-15", systolic: 135, diastolic: 85, heartRate: 72, weight: 175 },
    { date: "2024-12-20", systolic: 132, diastolic: 82, heartRate: 68, weight: 174 },
    { date: "2024-12-25", systolic: 128, diastolic: 80, heartRate: 70, weight: 173 },
    { date: "2024-12-30", systolic: 125, diastolic: 78, heartRate: 69, weight: 172 },
    { date: "2025-01-05", systolic: 122, diastolic: 76, heartRate: 67, weight: 171 },
    { date: "2025-01-10", systolic: 120, diastolic: 75, heartRate: 65, weight: 170 },
    { date: "2025-01-15", systolic: 118, diastolic: 74, heartRate: 64, weight: 169 },
  ]

  const appointmentData = [
    { month: "Oct", appointments: 2 },
    { month: "Nov", appointments: 1 },
    { month: "Dec", appointments: 3 },
    { month: "Jan", appointments: 2 },
  ]

  const healthGoalsData = [
    { name: "Blood Pressure", current: 118, target: 120, unit: "mmHg", status: "on-track" },
    { name: "Weight", current: 169, target: 165, unit: "lbs", status: "improving" },
    { name: "Medication Adherence", current: 96, target: 95, unit: "%", status: "achieved" },
    { name: "Exercise", current: 4, target: 5, unit: "days/week", status: "needs-attention" },
  ]

  const conditionBreakdown = [
    { name: "Hypertension", value: 40, color: "#15803d" },
    { name: "Diabetes", value: 30, color: "#84cc16" },
    { name: "Preventive Care", value: 20, color: "#22c55e" },
    { name: "Other", value: 10, color: "#86efac" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "achieved":
        return "secondary"
      case "on-track":
        return "default"
      case "improving":
        return "secondary"
      case "needs-attention":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "achieved":
        return <Award className="h-4 w-4" />
      case "on-track":
        return <Target className="h-4 w-4" />
      case "improving":
        return <TrendingUp className="h-4 w-4" />
      case "needs-attention":
        return <TrendingDown className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Health Analytics</h1>
            <p className="text-muted-foreground">Track your health progress and insights over time</p>
          </div>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Score</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">92</div>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="h-3 w-3" />
                +7 from last month
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Medication Adherence</CardTitle>
              <Pill className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">96%</div>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="h-3 w-3" />
                +4% from last month
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Blood Pressure</CardTitle>
              <Heart className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">118/74</div>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingDown className="h-3 w-3" />
                Improved from 135/85
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">8</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">This year</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="goals">Health Goals</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Health Score Trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Health Score Trend</CardTitle>
                  <CardDescription>Your overall health score over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={healthScoreData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="score" stroke="#15803d" fill="#15803d" fillOpacity={0.1} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Condition Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Health Focus Areas</CardTitle>
                  <CardDescription>Distribution of your healthcare activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={conditionBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {conditionBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Appointments Over Time */}
            <Card>
              <CardHeader>
                <CardTitle>Healthcare Visits</CardTitle>
                <CardDescription>Number of appointments and visits over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={appointmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="appointments" fill="#15803d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Vital Signs Tab */}
          <TabsContent value="vitals" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Blood Pressure */}
              <Card>
                <CardHeader>
                  <CardTitle>Blood Pressure Trend</CardTitle>
                  <CardDescription>Systolic and diastolic pressure over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={vitalSignsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="systolic" stroke="#15803d" strokeWidth={2} />
                      <Line type="monotone" dataKey="diastolic" stroke="#84cc16" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Heart Rate & Weight */}
              <Card>
                <CardHeader>
                  <CardTitle>Heart Rate & Weight</CardTitle>
                  <CardDescription>Tracking your heart rate and weight changes</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={vitalSignsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="heartRate" stroke="#15803d" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="weight" stroke="#84cc16" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Current Vitals */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">118/74</div>
                    <p className="text-sm text-muted-foreground">Blood Pressure</p>
                    <Badge variant="secondary" className="mt-2">
                      Normal
                    </Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">64</div>
                    <p className="text-sm text-muted-foreground">Heart Rate (bpm)</p>
                    <Badge variant="secondary" className="mt-2">
                      Good
                    </Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">169</div>
                    <p className="text-sm text-muted-foreground">Weight (lbs)</p>
                    <Badge variant="secondary" className="mt-2">
                      Improving
                    </Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">98.6°F</div>
                    <p className="text-sm text-muted-foreground">Temperature</p>
                    <Badge variant="secondary" className="mt-2">
                      Normal
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Medication Adherence</CardTitle>
                <CardDescription>Your medication compliance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={medicationAdherenceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="adherence" stroke="#15803d" fill="#15803d" fillOpacity={0.1} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Adherence by Medication</CardTitle>
                  <CardDescription>Individual medication compliance rates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Lisinopril</span>
                      <span>95%</span>
                    </div>
                    <Progress value={95} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Metformin</span>
                      <span>88%</span>
                    </div>
                    <Progress value={88} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Vitamin D3</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Medication Insights</CardTitle>
                  <CardDescription>Key observations and recommendations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800">Great Progress</span>
                    </div>
                    <p className="text-xs text-green-700 mt-1">Your adherence has improved by 8% this month</p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Recommendation</span>
                    </div>
                    <p className="text-xs text-blue-700 mt-1">Consider setting earlier reminders for evening doses</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Health Goals Tab */}
          <TabsContent value="goals" className="space-y-6">
            <div className="grid gap-4">
              {healthGoalsData.map((goal, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          {getStatusIcon(goal.status)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{goal.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Current: {goal.current} {goal.unit} | Target: {goal.target} {goal.unit}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">
                            {Math.round((goal.current / goal.target) * 100)}%
                          </div>
                          <Progress value={(goal.current / goal.target) * 100} className="w-24" />
                        </div>
                        <Badge variant={getStatusColor(goal.status)}>{goal.status.replace("-", " ")}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
