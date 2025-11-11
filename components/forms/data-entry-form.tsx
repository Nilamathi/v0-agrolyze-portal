"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle } from "lucide-react"

export default function DataEntryForm() {
  const [activeTab, setActiveTab] = useState("mrl")
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    cropType: "",
    dateCollected: "",
    residue: "",
    pesticide: "",
    quantity: "",
    unit: "mg/kg",
    notes: "",
  })

  const [amuFormData, setAmuFormData] = useState({
    animalType: "",
    dateAdministered: "",
    antibiotic: "",
    dosage: "",
    reason: "",
    durationDays: "",
    notes: "",
  })

  const handleMRLSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] MRL Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ cropType: "", dateCollected: "", residue: "", pesticide: "", quantity: "", unit: "mg/kg", notes: "" })
  }

  const handleAMUSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] AMU Form submitted:", amuFormData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setAmuFormData({
      animalType: "",
      dateAdministered: "",
      antibiotic: "",
      dosage: "",
      reason: "",
      durationDays: "",
      notes: "",
    })
  }

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-balance">Data Entry</h1>
        <p className="text-muted-foreground">Enter MRL and AMU monitoring data</p>
      </div>

      {submitted && (
        <div className="flex gap-2 p-4 rounded-md bg-green-50 text-green-900 border border-green-200">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <p>Data submitted successfully!</p>
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="mrl">MRL Data</TabsTrigger>
          <TabsTrigger value="amu">AMU Data</TabsTrigger>
        </TabsList>

        {/* MRL Form */}
        <TabsContent value="mrl" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Maximum Residue Level (MRL) Entry</CardTitle>
              <CardDescription>Record pesticide residue levels in crops</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleMRLSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cropType">Crop Type</Label>
                    <Select
                      value={formData.cropType}
                      onValueChange={(value) => setFormData({ ...formData, cropType: value })}
                    >
                      <SelectTrigger id="cropType">
                        <SelectValue placeholder="Select crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="rice">Rice</SelectItem>
                        <SelectItem value="corn">Corn</SelectItem>
                        <SelectItem value="soybean">Soybean</SelectItem>
                        <SelectItem value="vegetables">Vegetables</SelectItem>
                        <SelectItem value="fruits">Fruits</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateCollected">Date Collected</Label>
                    <Input
                      id="dateCollected"
                      type="date"
                      value={formData.dateCollected}
                      onChange={(e) => setFormData({ ...formData, dateCollected: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pesticide">Pesticide Name</Label>
                    <Input
                      id="pesticide"
                      placeholder="e.g., Chlorpyrifos"
                      value={formData.pesticide}
                      onChange={(e) => setFormData({ ...formData, pesticide: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="residue">Residue Classification</Label>
                    <Select
                      value={formData.residue}
                      onValueChange={(value) => setFormData({ ...formData, residue: value })}
                    >
                      <SelectTrigger id="residue">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="within_limits">Within Limits</SelectItem>
                        <SelectItem value="above_limits">Above Limits</SelectItem>
                        <SelectItem value="pending_review">Pending Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity Detected</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="0.0"
                      step="0.01"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit of Measurement</Label>
                    <Select value={formData.unit} onValueChange={(value) => setFormData({ ...formData, unit: value })}>
                      <SelectTrigger id="unit">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mg/kg">mg/kg</SelectItem>
                        <SelectItem value="µg/kg">µg/kg</SelectItem>
                        <SelectItem value="ppm">ppm</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Input
                    id="notes"
                    placeholder="Any relevant notes..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Submit MRL Data
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AMU Form */}
        <TabsContent value="amu" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Antimicrobial Use (AMU) Entry</CardTitle>
              <CardDescription>Record antimicrobial usage in livestock</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAMUSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="animalType">Animal Type</Label>
                    <Select
                      value={amuFormData.animalType}
                      onValueChange={(value) => setAmuFormData({ ...amuFormData, animalType: value })}
                    >
                      <SelectTrigger id="animalType">
                        <SelectValue placeholder="Select animal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cattle">Cattle</SelectItem>
                        <SelectItem value="poultry">Poultry</SelectItem>
                        <SelectItem value="swine">Swine</SelectItem>
                        <SelectItem value="sheep">Sheep</SelectItem>
                        <SelectItem value="goat">Goat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateAdministered">Date Administered</Label>
                    <Input
                      id="dateAdministered"
                      type="date"
                      value={amuFormData.dateAdministered}
                      onChange={(e) => setAmuFormData({ ...amuFormData, dateAdministered: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="antibiotic">Antibiotic Name</Label>
                    <Input
                      id="antibiotic"
                      placeholder="e.g., Amoxicillin"
                      value={amuFormData.antibiotic}
                      onChange={(e) => setAmuFormData({ ...amuFormData, antibiotic: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dosage">Dosage (mg)</Label>
                    <Input
                      id="dosage"
                      type="number"
                      placeholder="0.0"
                      step="0.01"
                      value={amuFormData.dosage}
                      onChange={(e) => setAmuFormData({ ...amuFormData, dosage: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason for Use</Label>
                    <Select
                      value={amuFormData.reason}
                      onValueChange={(value) => setAmuFormData({ ...amuFormData, reason: value })}
                    >
                      <SelectTrigger id="reason">
                        <SelectValue placeholder="Select reason" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="therapeutic">Therapeutic</SelectItem>
                        <SelectItem value="prophylactic">Prophylactic</SelectItem>
                        <SelectItem value="growth_promotion">Growth Promotion</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="durationDays">Duration (Days)</Label>
                    <Input
                      id="durationDays"
                      type="number"
                      placeholder="0"
                      value={amuFormData.durationDays}
                      onChange={(e) => setAmuFormData({ ...amuFormData, durationDays: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amuNotes">Additional Notes</Label>
                  <Input
                    id="amuNotes"
                    placeholder="Any relevant notes..."
                    value={amuFormData.notes}
                    onChange={(e) => setAmuFormData({ ...amuFormData, notes: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Submit AMU Data
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
