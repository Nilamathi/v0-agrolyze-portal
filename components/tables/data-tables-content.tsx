"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"

const mrlRecords = [
  {
    id: 1,
    date: "2024-06-15",
    crop: "Wheat",
    pesticide: "Chlorpyrifos",
    residue: "0.05",
    unit: "mg/kg",
    status: "Within Limits",
  },
  {
    id: 2,
    date: "2024-06-14",
    crop: "Rice",
    pesticide: "Carbofuran",
    residue: "0.08",
    unit: "mg/kg",
    status: "Within Limits",
  },
  {
    id: 3,
    date: "2024-06-13",
    crop: "Corn",
    pesticide: "Parathion",
    residue: "0.15",
    unit: "mg/kg",
    status: "Above Limits",
  },
  {
    id: 4,
    date: "2024-06-12",
    crop: "Vegetables",
    pesticide: "Malathion",
    residue: "0.03",
    unit: "mg/kg",
    status: "Within Limits",
  },
  {
    id: 5,
    date: "2024-06-11",
    crop: "Fruits",
    pesticide: "Dimethoate",
    residue: "0.12",
    unit: "mg/kg",
    status: "Pending Review",
  },
  {
    id: 6,
    date: "2024-06-10",
    crop: "Soybean",
    pesticide: "Quinalphos",
    residue: "0.02",
    unit: "mg/kg",
    status: "Within Limits",
  },
  {
    id: 7,
    date: "2024-06-09",
    crop: "Wheat",
    pesticide: "Chlorpyrifos",
    residue: "0.06",
    unit: "mg/kg",
    status: "Within Limits",
  },
  {
    id: 8,
    date: "2024-06-08",
    crop: "Rice",
    pesticide: "Carbofuran",
    residue: "0.18",
    unit: "mg/kg",
    status: "Above Limits",
  },
]

const amuRecords = [
  {
    id: 1,
    date: "2024-06-15",
    animal: "Cattle",
    antibiotic: "Amoxicillin",
    dosage: "25",
    duration: "5",
    reason: "Therapeutic",
  },
  {
    id: 2,
    date: "2024-06-14",
    animal: "Poultry",
    antibiotic: "Enrofloxacin",
    dosage: "10",
    duration: "3",
    reason: "Prophylactic",
  },
  {
    id: 3,
    date: "2024-06-13",
    animal: "Swine",
    antibiotic: "Oxytetracycline",
    dosage: "15",
    duration: "7",
    reason: "Therapeutic",
  },
  {
    id: 4,
    date: "2024-06-12",
    animal: "Cattle",
    antibiotic: "Penicillin",
    dosage: "30",
    duration: "5",
    reason: "Therapeutic",
  },
  {
    id: 5,
    date: "2024-06-11",
    animal: "Sheep",
    antibiotic: "Amoxicillin",
    dosage: "20",
    duration: "3",
    reason: "Prophylactic",
  },
  {
    id: 6,
    date: "2024-06-10",
    animal: "Goat",
    antibiotic: "Gentamicin",
    dosage: "8",
    duration: "5",
    reason: "Therapeutic",
  },
  {
    id: 7,
    date: "2024-06-09",
    animal: "Poultry",
    antibiotic: "Ciprofloxacin",
    dosage: "12",
    duration: "3",
    reason: "Therapeutic",
  },
  {
    id: 8,
    date: "2024-06-08",
    animal: "Cattle",
    antibiotic: "Tetracycline",
    dosage: "25",
    duration: "7",
    reason: "Prophylactic",
  },
]

const ITEMS_PER_PAGE = 5

export default function DataTablesContent() {
  const [activeTab, setActiveTab] = useState("mrl")
  const [mrlSearch, setMrlSearch] = useState("")
  const [amuSearch, setAmuSearch] = useState("")
  const [mrlFilter, setMrlFilter] = useState("all")
  const [mrlPage, setMrlPage] = useState(1)
  const [amuPage, setAmuPage] = useState(1)

  // MRL Table Logic
  const filteredMRL = useMemo(() => {
    return mrlRecords.filter((record) => {
      const matchesSearch =
        record.crop.toLowerCase().includes(mrlSearch.toLowerCase()) ||
        record.pesticide.toLowerCase().includes(mrlSearch.toLowerCase())
      const matchesFilter = mrlFilter === "all" || record.status === mrlFilter
      return matchesSearch && matchesFilter
    })
  }, [mrlSearch, mrlFilter])

  const mrlPaginatedData = useMemo(() => {
    const start = (mrlPage - 1) * ITEMS_PER_PAGE
    return filteredMRL.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredMRL, mrlPage])

  const mrlTotalPages = Math.ceil(filteredMRL.length / ITEMS_PER_PAGE)

  // AMU Table Logic
  const filteredAMU = useMemo(() => {
    return amuRecords.filter((record) => {
      return (
        record.animal.toLowerCase().includes(amuSearch.toLowerCase()) ||
        record.antibiotic.toLowerCase().includes(amuSearch.toLowerCase())
      )
    })
  }, [amuSearch])

  const amuPaginatedData = useMemo(() => {
    const start = (amuPage - 1) * ITEMS_PER_PAGE
    return filteredAMU.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredAMU, amuPage])

  const amuTotalPages = Math.ceil(filteredAMU.length / ITEMS_PER_PAGE)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Within Limits":
        return "bg-green-100 text-green-800"
      case "Above Limits":
        return "bg-red-100 text-red-800"
      case "Pending Review":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-balance">Data Tables</h1>
        <p className="text-muted-foreground">View and filter MRL and AMU records</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="mrl">MRL Records</TabsTrigger>
          <TabsTrigger value="amu">AMU Records</TabsTrigger>
        </TabsList>

        {/* MRL Records Table */}
        <TabsContent value="mrl" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Maximum Residue Level Records</CardTitle>
              <CardDescription>Pesticide residue monitoring data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by crop or pesticide..."
                      value={mrlSearch}
                      onChange={(e) => {
                        setMrlSearch(e.target.value)
                        setMrlPage(1)
                      }}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select
                  value={mrlFilter}
                  onValueChange={(value) => {
                    setMrlFilter(value)
                    setMrlPage(1)
                  }}
                >
                  <SelectTrigger className="md:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Within Limits">Within Limits</SelectItem>
                    <SelectItem value="Above Limits">Above Limits</SelectItem>
                    <SelectItem value="Pending Review">Pending Review</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr className="text-muted-foreground">
                      <th className="text-left py-3 px-4 font-medium">Date</th>
                      <th className="text-left py-3 px-4 font-medium">Crop</th>
                      <th className="text-left py-3 px-4 font-medium">Pesticide</th>
                      <th className="text-left py-3 px-4 font-medium">Residue</th>
                      <th className="text-left py-3 px-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mrlPaginatedData.map((record) => (
                      <tr key={record.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">{record.date}</td>
                        <td className="py-3 px-4">{record.crop}</td>
                        <td className="py-3 px-4">{record.pesticide}</td>
                        <td className="py-3 px-4">
                          {record.residue} {record.unit}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(record.status)}`}>
                            {record.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between pt-4">
                <p className="text-sm text-muted-foreground">
                  Showing {mrlPaginatedData.length > 0 ? (mrlPage - 1) * ITEMS_PER_PAGE + 1 : 0} to{" "}
                  {Math.min(mrlPage * ITEMS_PER_PAGE, filteredMRL.length)} of {filteredMRL.length}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setMrlPage(Math.max(1, mrlPage - 1))}
                    disabled={mrlPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <span className="flex items-center px-3 text-sm">
                    {mrlPage} / {mrlTotalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setMrlPage(Math.min(mrlTotalPages, mrlPage + 1))}
                    disabled={mrlPage === mrlTotalPages}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AMU Records Table */}
        <TabsContent value="amu" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Antimicrobial Use Records</CardTitle>
              <CardDescription>Livestock antimicrobial usage data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by animal or antibiotic..."
                  value={amuSearch}
                  onChange={(e) => {
                    setAmuSearch(e.target.value)
                    setAmuPage(1)
                  }}
                  className="pl-9"
                />
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr className="text-muted-foreground">
                      <th className="text-left py-3 px-4 font-medium">Date</th>
                      <th className="text-left py-3 px-4 font-medium">Animal</th>
                      <th className="text-left py-3 px-4 font-medium">Antibiotic</th>
                      <th className="text-left py-3 px-4 font-medium">Dosage (mg)</th>
                      <th className="text-left py-3 px-4 font-medium">Duration (Days)</th>
                      <th className="text-left py-3 px-4 font-medium">Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {amuPaginatedData.map((record) => (
                      <tr key={record.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">{record.date}</td>
                        <td className="py-3 px-4">{record.animal}</td>
                        <td className="py-3 px-4">{record.antibiotic}</td>
                        <td className="py-3 px-4">{record.dosage}</td>
                        <td className="py-3 px-4">{record.duration}</td>
                        <td className="py-3 px-4 capitalize">{record.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between pt-4">
                <p className="text-sm text-muted-foreground">
                  Showing {amuPaginatedData.length > 0 ? (amuPage - 1) * ITEMS_PER_PAGE + 1 : 0} to{" "}
                  {Math.min(amuPage * ITEMS_PER_PAGE, filteredAMU.length)} of {filteredAMU.length}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setAmuPage(Math.max(1, amuPage - 1))}
                    disabled={amuPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <span className="flex items-center px-3 text-sm">
                    {amuPage} / {amuTotalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setAmuPage(Math.min(amuTotalPages, amuPage + 1))}
                    disabled={amuPage === amuTotalPages}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
