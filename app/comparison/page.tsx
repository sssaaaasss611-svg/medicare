"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Navigation } from "@/components/navigation"
import { Check, X, Star, MapPin, Phone, Clock, Filter } from "lucide-react"

export default function ComparisonPage() {
  const [selectedPlans, setSelectedPlans] = useState<number[]>([1, 2])
  const [selectedProviders, setSelectedProviders] = useState<number[]>([1, 2])
  const [comparisonType, setComparisonType] = useState("plans")

  // Mock data - will be replaced with real data when Supabase is connected
  const healthcarePlans = [
    {
      id: 1,
      name: "Premium Health Plus",
      provider: "BlueCross BlueShield",
      monthlyPremium: 450,
      deductible: 1500,
      outOfPocketMax: 8000,
      copayPrimary: 25,
      copaySpecialist: 50,
      prescriptionCoverage: "Tier 1: $10, Tier 2: $30, Tier 3: $60",
      networkSize: "Large",
      rating: 4.5,
      features: [
        "Preventive care covered 100%",
        "Telehealth included",
        "Mental health coverage",
        "Prescription drug coverage",
        "Emergency care coverage",
      ],
      pros: ["Comprehensive coverage", "Large provider network", "Low copays"],
      cons: ["Higher premium", "Higher deductible"],
    },
    {
      id: 2,
      name: "Essential Care",
      provider: "Aetna",
      monthlyPremium: 320,
      deductible: 2500,
      outOfPocketMax: 7500,
      copayPrimary: 35,
      copaySpecialist: 65,
      prescriptionCoverage: "Tier 1: $15, Tier 2: $40, Tier 3: $80",
      networkSize: "Medium",
      rating: 4.2,
      features: [
        "Preventive care covered 100%",
        "Basic telehealth",
        "Emergency care coverage",
        "Generic drug coverage",
      ],
      pros: ["Lower premium", "Good basic coverage", "Reasonable network"],
      cons: ["Higher deductible", "Limited specialist network", "Higher copays"],
    },
    {
      id: 3,
      name: "Budget Basic",
      provider: "Humana",
      monthlyPremium: 220,
      deductible: 4000,
      outOfPocketMax: 8500,
      copayPrimary: 45,
      copaySpecialist: 85,
      prescriptionCoverage: "Tier 1: $20, Tier 2: $50, Tier 3: $100",
      networkSize: "Small",
      rating: 3.8,
      features: ["Preventive care covered 100%", "Emergency care coverage", "Basic prescription coverage"],
      pros: ["Lowest premium", "Covers essentials"],
      cons: ["Very high deductible", "Limited network", "High copays", "Minimal coverage"],
    },
  ]

  const healthcareProviders = [
    {
      id: 1,
      name: "City Medical Center",
      type: "Hospital System",
      location: "Downtown",
      distance: "2.3 miles",
      phone: "(555) 123-4567",
      rating: 4.6,
      specialties: ["Cardiology", "Oncology", "Orthopedics", "Emergency Medicine"],
      acceptedInsurance: ["BlueCross", "Aetna", "Cigna", "UnitedHealth"],
      waitTime: "2-3 weeks",
      features: [
        "24/7 Emergency Care",
        "Advanced Imaging",
        "Surgical Services",
        "Telehealth Available",
        "Parking Available",
      ],
      pros: ["Excellent reputation", "Comprehensive services", "Convenient location"],
      cons: ["Longer wait times", "Higher costs", "Busy environment"],
    },
    {
      id: 2,
      name: "Community Health Partners",
      type: "Medical Group",
      location: "Midtown",
      distance: "4.1 miles",
      phone: "(555) 987-6543",
      rating: 4.3,
      specialties: ["Family Medicine", "Internal Medicine", "Pediatrics", "Women's Health"],
      acceptedInsurance: ["BlueCross", "Aetna", "Humana"],
      waitTime: "1-2 weeks",
      features: ["Same-day Appointments", "Telehealth Available", "Electronic Records", "Pharmacy On-site"],
      pros: ["Shorter wait times", "Personal care", "Good value"],
      cons: ["Limited specialties", "Smaller facility", "Less advanced equipment"],
    },
    {
      id: 3,
      name: "Wellness Clinic Network",
      type: "Clinic Chain",
      location: "Multiple Locations",
      distance: "1.8 miles",
      phone: "(555) 456-7890",
      rating: 4.0,
      specialties: ["Primary Care", "Urgent Care", "Preventive Medicine"],
      acceptedInsurance: ["Most Major Plans"],
      waitTime: "Same day - 1 week",
      features: ["Walk-in Appointments", "Extended Hours", "Multiple Locations", "Affordable Care"],
      pros: ["Convenient locations", "Flexible scheduling", "Affordable"],
      cons: ["Basic services only", "High turnover", "Less personalized care"],
    },
  ]

  const togglePlanSelection = (planId: number) => {
    setSelectedPlans((prev) =>
      prev.includes(planId) ? prev.filter((id) => id !== planId) : [...prev, planId].slice(0, 3),
    )
  }

  const toggleProviderSelection = (providerId: number) => {
    setSelectedProviders((prev) =>
      prev.includes(providerId) ? prev.filter((id) => id !== providerId) : [...prev, providerId].slice(0, 3),
    )
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Healthcare Comparison</h1>
            <p className="text-muted-foreground">Compare healthcare plans and providers to make informed decisions</p>
          </div>
          <Select value={comparisonType} onValueChange={setComparisonType}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="plans">Compare Plans</SelectItem>
              <SelectItem value="providers">Compare Providers</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs value={comparisonType} onValueChange={setComparisonType} className="space-y-6">
          <TabsList>
            <TabsTrigger value="plans">Healthcare Plans</TabsTrigger>
            <TabsTrigger value="providers">Healthcare Providers</TabsTrigger>
          </TabsList>

          {/* Healthcare Plans Comparison */}
          <TabsContent value="plans" className="space-y-6">
            {/* Plan Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-primary" />
                  Select Plans to Compare
                </CardTitle>
                <CardDescription>Choose up to 3 healthcare plans to compare side by side</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {healthcarePlans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedPlans.includes(plan.id) ? "border-primary bg-primary/5" : "border-border"
                      }`}
                      onClick={() => togglePlanSelection(plan.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{plan.name}</h3>
                        <Checkbox checked={selectedPlans.includes(plan.id)} readOnly />
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{plan.provider}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-primary">${plan.monthlyPremium}/mo</span>
                        <div className="flex items-center gap-1">
                          {renderStars(plan.rating)}
                          <span className="text-sm text-muted-foreground">({plan.rating})</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Plans Comparison Table */}
            {selectedPlans.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Plan Comparison</CardTitle>
                  <CardDescription>Detailed comparison of selected healthcare plans</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-4 font-medium">Feature</th>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <th key={planId} className="text-center p-4 font-medium">
                                <div>
                                  <div className="font-semibold">{plan?.name}</div>
                                  <div className="text-sm text-muted-foreground">{plan?.provider}</div>
                                </div>
                              </th>
                            )
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-4 font-medium">Monthly Premium</td>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <td key={planId} className="text-center p-4">
                                <span className="text-lg font-bold text-primary">${plan?.monthlyPremium}</span>
                              </td>
                            )
                          })}
                        </tr>
                        <tr className="border-b">
                          <td className="p-4 font-medium">Deductible</td>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <td key={planId} className="text-center p-4">
                                ${plan?.deductible}
                              </td>
                            )
                          })}
                        </tr>
                        <tr className="border-b">
                          <td className="p-4 font-medium">Out-of-Pocket Max</td>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <td key={planId} className="text-center p-4">
                                ${plan?.outOfPocketMax}
                              </td>
                            )
                          })}
                        </tr>
                        <tr className="border-b">
                          <td className="p-4 font-medium">Primary Care Copay</td>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <td key={planId} className="text-center p-4">
                                ${plan?.copayPrimary}
                              </td>
                            )
                          })}
                        </tr>
                        <tr className="border-b">
                          <td className="p-4 font-medium">Specialist Copay</td>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <td key={planId} className="text-center p-4">
                                ${plan?.copaySpecialist}
                              </td>
                            )
                          })}
                        </tr>
                        <tr className="border-b">
                          <td className="p-4 font-medium">Network Size</td>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <td key={planId} className="text-center p-4">
                                <Badge variant="outline">{plan?.networkSize}</Badge>
                              </td>
                            )
                          })}
                        </tr>
                        <tr className="border-b">
                          <td className="p-4 font-medium">Rating</td>
                          {selectedPlans.map((planId) => {
                            const plan = healthcarePlans.find((p) => p.id === planId)
                            return (
                              <td key={planId} className="text-center p-4">
                                <div className="flex items-center justify-center gap-1">
                                  {renderStars(plan?.rating || 0)}
                                  <span className="ml-1 text-sm">({plan?.rating})</span>
                                </div>
                              </td>
                            )
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Pros and Cons */}
                  <div className="mt-8 grid gap-6">
                    {selectedPlans.map((planId) => {
                      const plan = healthcarePlans.find((p) => p.id === planId)
                      return (
                        <div key={planId} className="border rounded-lg p-4">
                          <h4 className="font-semibold mb-4">{plan?.name} - Pros & Cons</h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <h5 className="font-medium text-green-700 mb-2 flex items-center gap-2">
                                <Check className="h-4 w-4" />
                                Pros
                              </h5>
                              <ul className="space-y-1">
                                {plan?.pros.map((pro, index) => (
                                  <li key={index} className="text-sm text-green-600 flex items-center gap-2">
                                    <Check className="h-3 w-3" />
                                    {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h5 className="font-medium text-red-700 mb-2 flex items-center gap-2">
                                <X className="h-4 w-4" />
                                Cons
                              </h5>
                              <ul className="space-y-1">
                                {plan?.cons.map((con, index) => (
                                  <li key={index} className="text-sm text-red-600 flex items-center gap-2">
                                    <X className="h-3 w-3" />
                                    {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Healthcare Providers Comparison */}
          <TabsContent value="providers" className="space-y-6">
            {/* Provider Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-primary" />
                  Select Providers to Compare
                </CardTitle>
                <CardDescription>Choose up to 3 healthcare providers to compare</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {healthcareProviders.map((provider) => (
                    <div
                      key={provider.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedProviders.includes(provider.id) ? "border-primary bg-primary/5" : "border-border"
                      }`}
                      onClick={() => toggleProviderSelection(provider.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{provider.name}</h3>
                        <Checkbox checked={selectedProviders.includes(provider.id)} readOnly />
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{provider.type}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{provider.distance}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {renderStars(provider.rating)}
                          <span className="text-sm text-muted-foreground">({provider.rating})</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Providers Comparison */}
            {selectedProviders.length > 0 && (
              <div className="grid gap-6">
                {selectedProviders.map((providerId) => {
                  const provider = healthcareProviders.find((p) => p.id === providerId)
                  return (
                    <Card key={providerId}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {provider?.name}
                              <Badge variant="outline">{provider?.type}</Badge>
                            </CardTitle>
                            <CardDescription className="flex items-center gap-4 mt-2">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {provider?.location} • {provider?.distance}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone className="h-4 w-4" />
                                {provider?.phone}
                              </span>
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-1">{renderStars(provider?.rating || 0)}</div>
                            <span className="text-sm text-muted-foreground">{provider?.rating} rating</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                          <div>
                            <h4 className="font-medium mb-2">Specialties</h4>
                            <div className="flex flex-wrap gap-1">
                              {provider?.specialties.map((specialty, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">Insurance Accepted</h4>
                            <div className="flex flex-wrap gap-1">
                              {provider?.acceptedInsurance.map((insurance, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {insurance}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              Wait Time
                            </h4>
                            <p className="text-sm">{provider?.waitTime}</p>
                          </div>
                        </div>

                        <div className="mt-6 grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-medium text-green-700 mb-2 flex items-center gap-2">
                              <Check className="h-4 w-4" />
                              Advantages
                            </h4>
                            <ul className="space-y-1">
                              {provider?.pros.map((pro, index) => (
                                <li key={index} className="text-sm text-green-600 flex items-center gap-2">
                                  <Check className="h-3 w-3" />
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-medium text-red-700 mb-2 flex items-center gap-2">
                              <X className="h-4 w-4" />
                              Considerations
                            </h4>
                            <ul className="space-y-1">
                              {provider?.cons.map((con, index) => (
                                <li key={index} className="text-sm text-red-600 flex items-center gap-2">
                                  <X className="h-3 w-3" />
                                  {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
