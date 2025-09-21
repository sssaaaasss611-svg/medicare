"use client"

import { Button } from "@/components/ui/button"
import {
  Heart,
  Home,
  FileText,
  Calendar,
  Activity,
  Shield,
  BarChart3,
  Bell,
  Bot,
  Stethoscope,
  FileSearch,
  Brain,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigationItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/records", label: "Health Records", icon: FileText },
  { href: "/medications", label: "Medications", icon: Calendar },
  { href: "/analytics", label: "Analytics", icon: Activity },
  { href: "/ai-dashboard", label: "AI Dashboard", icon: Brain },
  { href: "/assistant", label: "AI Assistant", icon: Bot },
  { href: "/symptom-checker", label: "Symptom Checker", icon: Stethoscope },
  { href: "/document-analysis", label: "Document Analysis", icon: FileSearch },
  { href: "/emergency", label: "Emergency", icon: Shield },
  { href: "/comparison", label: "Compare Plans", icon: BarChart3 },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="flex items-center gap-2 py-4">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">MediPulse</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={cn("gap-2", isActive && "bg-primary text-primary-foreground")}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </Button>
            <Button variant="outline" size="sm">
              Profile
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
