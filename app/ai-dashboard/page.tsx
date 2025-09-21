"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Navigation } from "@/components/navigation"
import {
  Bot,
  MessageCircle,
  Stethoscope,
  FileSearch,
  TrendingUp,
  Clock,
  ArrowRight,
  Sparkles,
  Brain,
  Activity,
} from "lucide-react"
import Link from "next/link"

interface AIUsageStats {
  totalQueries: number
  chatSessions: number
  symptomChecks: number
  documentsAnalyzed: number
  weeklyGrowth: number
}

export default function AIDashboardPage() {
  const [stats, setStats] = useState<AIUsageStats>({
    totalQueries: 0,
    chatSessions: 0,
    symptomChecks: 0,
    documentsAnalyzed: 0,
    weeklyGrowth: 0,
  })

  // Simulate loading stats (in real app, this would come from API)
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        totalQueries: 247,
        chatSessions: 89,
        symptomChecks: 34,
        documentsAnalyzed: 12,
        weeklyGrowth: 23,
      })
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const aiFeatures = [
    {
      title: "Health Assistant",
      description: "Chat with AI for personalized health guidance and questions",
      icon: Bot,
      href: "/assistant",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      usage: stats.chatSessions,
      usageLabel: "conversations",
    },
    {
      title: "Symptom Checker",
      description: "AI-powered symptom analysis and health recommendations",
      icon: Stethoscope,
      href: "/symptom-checker",
      color: "text-green-500",
      bgColor: "bg-green-50",
      usage: stats.symptomChecks,
      usageLabel: "checks completed",
    },
    {
      title: "Document Analysis",
      description: "Extract and organize information from medical documents",
      icon: FileSearch,
      href: "/document-analysis",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      usage: stats.documentsAnalyzed,
      usageLabel: "documents processed",
    },
  ]

  const recentActivity = [
    {
      type: "chat",
      title: "Asked about medication interactions",
      time: "2 hours ago",
      icon: MessageCircle,
    },
    {
      type: "symptom",
      title: "Completed symptom check for headache",
      time: "1 day ago",
      icon: Stethoscope,
    },
    {
      type: "document",
      title: "Analyzed lab report document",
      time: "3 days ago",
      icon: FileSearch,
    },
    {
      type: "chat",
      title: "Discussed sleep improvement strategies",
      time: "5 days ago",
      icon: MessageCircle,
    },
  ]

  const healthInsights = [
    {
      title: "Medication Adherence",
      value: "94%",
      trend: "+5%",
      description: "Based on your recent interactions",
    },
    {
      title: "Health Engagement",
      value: "High",
      trend: "+12%",
      description: "Active use of AI health tools",
    },
    {
      title: "Symptom Tracking",
      value: "Regular",
      trend: "Stable",
      description: "Consistent monitoring patterns",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="h-10 w-10 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">AI Health Dashboard</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Monitor your AI-powered health tools usage and get personalized insights.
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total AI Queries</p>
                    <p className="text-2xl font-bold text-foreground">{stats.totalQueries}</p>
                  </div>
                  <Activity className="h-8 w-8 text-primary" />
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-green-500">+{stats.weeklyGrowth}%</span>
                  <span className="text-muted-foreground ml-1">from last week</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Chat Sessions</p>
                    <p className="text-2xl font-bold text-foreground">{stats.chatSessions}</p>
                  </div>
                  <MessageCircle className="h-8 w-8 text-blue-500" />
                </div>
                <div className="mt-4">
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">75% more than last month</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Symptom Checks</p>
                    <p className="text-2xl font-bold text-foreground">{stats.symptomChecks}</p>
                  </div>
                  <Stethoscope className="h-8 w-8 text-green-500" />
                </div>
                <div className="mt-4">
                  <Progress value={60} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">Regular health monitoring</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Documents Analyzed</p>
                    <p className="text-2xl font-bold text-foreground">{stats.documentsAnalyzed}</p>
                  </div>
                  <FileSearch className="h-8 w-8 text-purple-500" />
                </div>
                <div className="mt-4">
                  <Progress value={40} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">Efficient document processing</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* AI Features */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    AI Health Tools
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {aiFeatures.map((feature, index) => {
                    const Icon = feature.icon
                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-lg ${feature.bgColor}`}>
                            <Icon className={`h-6 w-6 ${feature.color}`} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {feature.usage} {feature.usageLabel}
                            </p>
                          </div>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href={feature.href}>
                            Open
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Health Insights */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    AI-Generated Health Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    {healthInsights.map((insight, index) => (
                      <div key={index} className="p-4 border border-border rounded-lg">
                        <h4 className="font-medium text-foreground mb-1">{insight.title}</h4>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl font-bold text-primary">{insight.value}</span>
                          <span className="text-sm text-green-500">{insight.trend}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{insight.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Recent AI Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => {
                      const Icon = activity.icon
                      return (
                        <div key={index} className="flex items-start gap-3">
                          <div className="p-2 bg-muted rounded-lg">
                            <Icon className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">{activity.title}</p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button asChild className="w-full justify-start bg-transparent" variant="outline">
                    <Link href="/assistant">
                      <Bot className="mr-2 h-4 w-4" />
                      Start AI Chat
                    </Link>
                  </Button>
                  <Button asChild className="w-full justify-start bg-transparent" variant="outline">
                    <Link href="/symptom-checker">
                      <Stethoscope className="mr-2 h-4 w-4" />
                      Check Symptoms
                    </Link>
                  </Button>
                  <Button asChild className="w-full justify-start bg-transparent" variant="outline">
                    <Link href="/document-analysis">
                      <FileSearch className="mr-2 h-4 w-4" />
                      Analyze Document
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
