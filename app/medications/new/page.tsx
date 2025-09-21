"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Navigation } from "@/components/navigation"
import { ArrowLeft, Pill, Clock, User, Calendar } from "lucide-react"
import Link from "next/link"

export default function NewMedicationPage() {
  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    unit: "",
    frequency: "",
    times: [] as string[],
    startDate: "",
    endDate: "",
    prescribedBy: "",
    condition: "",
    instructions: "",
    reminders: true,
  })

  const [customTimes, setCustomTimes] = useState([""])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement medication creation logic when Supabase is connected
    console.log("New medication:", { ...formData, times: customTimes.filter((t) => t) })
  }

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addTimeSlot = () => {
    setCustomTimes([...customTimes, ""])
  }

  const removeTimeSlot = (index: number) => {
    setCustomTimes(customTimes.filter((_, i) => i !== index))
  }

  const updateTimeSlot = (index: number, value: string) => {
    const newTimes = [...customTimes]
    newTimes[index] = value
    setCustomTimes(newTimes)
  }

  const frequencies = [
    { value: "once-daily", label: "Once daily" },
    { value: "twice-daily", label: "Twice daily" },
    { value: "three-times-daily", label: "Three times daily" },
    { value: "four-times-daily", label: "Four times daily" },
    { value: "every-other-day", label: "Every other day" },
    { value: "weekly", label: "Weekly" },
    { value: "as-needed", label: "As needed" },
    { value: "custom", label: "Custom schedule" },
  ]

  const units = [
    { value: "mg", label: "mg" },
    { value: "g", label: "g" },
    { value: "ml", label: "ml" },
    { value: "IU", label: "IU" },
    { value: "mcg", label: "mcg" },
    { value: "tablets", label: "tablets" },
    { value: "capsules", label: "capsules" },
    { value: "drops", label: "drops" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/medications">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Medications
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add Medication</h1>
            <p className="text-muted-foreground">Set up a new medication with reminders</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-primary" />
                Medication Information
              </CardTitle>
              <CardDescription>Enter the details about your medication and dosing schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Medication Name *</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Lisinopril, Metformin"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dosage">Dosage *</Label>
                      <Input
                        id="dosage"
                        placeholder="e.g., 10, 500"
                        value={formData.dosage}
                        onChange={(e) => handleInputChange("dosage", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unit">Unit *</Label>
                      <Select value={formData.unit} onValueChange={(value) => handleInputChange("unit", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select unit" />
                        </SelectTrigger>
                        <SelectContent>
                          {units.map((unit) => (
                            <SelectItem key={unit.value} value={unit.value}>
                              {unit.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="condition">Condition/Purpose</Label>
                    <Input
                      id="condition"
                      placeholder="e.g., Hypertension, Type 2 Diabetes"
                      value={formData.condition}
                      onChange={(e) => handleInputChange("condition", e.target.value)}
                    />
                  </div>
                </div>

                {/* Dosing Schedule */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Dosing Schedule
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequency *</Label>
                    <Select value={formData.frequency} onValueChange={(value) => handleInputChange("frequency", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="How often do you take this?" />
                      </SelectTrigger>
                      <SelectContent>
                        {frequencies.map((freq) => (
                          <SelectItem key={freq.value} value={freq.value}>
                            {freq.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.frequency && (
                    <div className="space-y-4">
                      <Label>Reminder Times</Label>
                      {customTimes.map((time, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input
                            type="time"
                            value={time}
                            onChange={(e) => updateTimeSlot(index, e.target.value)}
                            className="flex-1"
                          />
                          {customTimes.length > 1 && (
                            <Button type="button" variant="outline" size="sm" onClick={() => removeTimeSlot(index)}>
                              Remove
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button type="button" variant="outline" size="sm" onClick={addTimeSlot}>
                        Add Time
                      </Button>
                    </div>
                  )}
                </div>

                {/* Duration */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Duration
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date *</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => handleInputChange("startDate", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate">End Date (Optional)</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => handleInputChange("endDate", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Healthcare Provider */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Healthcare Provider
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="prescribedBy">Prescribed By</Label>
                    <Input
                      id="prescribedBy"
                      placeholder="e.g., Dr. Sarah Johnson"
                      value={formData.prescribedBy}
                      onChange={(e) => handleInputChange("prescribedBy", e.target.value)}
                    />
                  </div>
                </div>

                {/* Instructions */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Instructions & Notes</h3>

                  <div className="space-y-2">
                    <Label htmlFor="instructions">Special Instructions</Label>
                    <Textarea
                      id="instructions"
                      placeholder="e.g., Take with food, Avoid alcohol, Take on empty stomach"
                      value={formData.instructions}
                      onChange={(e) => handleInputChange("instructions", e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>

                {/* Reminder Settings */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Reminder Settings</h3>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="reminders"
                      checked={formData.reminders}
                      onCheckedChange={(checked) => handleInputChange("reminders", checked as boolean)}
                    />
                    <Label htmlFor="reminders">Enable medication reminders</Label>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex items-center justify-end gap-4 pt-6 border-t border-border">
                  <Link href="/medications">
                    <Button variant="outline">Cancel</Button>
                  </Link>
                  <Button type="submit">
                    <Pill className="h-4 w-4 mr-2" />
                    Add Medication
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
