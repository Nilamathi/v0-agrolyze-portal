"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const areaData = [
  { month: "Jan", compliant: 92, nonCompliant: 8 },
  { month: "Feb", compliant: 94, nonCompliant: 6 },
  { month: "Mar", compliant: 91, nonCompliant: 9 },
  { month: "Apr", compliant: 96, nonCompliant: 4 },
  { month: "May", compliant: 98, nonCompliant: 2 },
  { month: "Jun", compliant: 99, nonCompliant: 1 },
]

const trendData = [
  { week: "Week 1", mrlIncidents: 5, amuCases: 8 },
  { week: "Week 2", mrlIncidents: 4, amuCases: 6 },
  { week: "Week 3", mrlIncidents: 3, amuCases: 5 },
  { week: "Week 4", mrlIncidents: 2, amuCases: 3 },
  { week: "Week 5", mrlIncidents: 1, amuCases: 2 },
  { week: "Week 6", mrlIncidents: 1, amuCases: 1 },
]

const farmPerformance = [
  { farm: "Farm A", mrlCompliance: 98, amuReduction: 45 },
  { farm: "Farm B", mrlCompliance: 95, amuReduction: 35 },
  { farm: "Farm C", mrlCompliance: 92, amuReduction: 28 },
  { farm: "Farm D", mrlCompliance: 97, amuReduction: 42 },
]

export default function AnalyticsContent() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-balance">Analytics & Insights</h1>
        <p className="text-muted-foreground">Comprehensive data analysis and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compliance Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Trend</CardTitle>
            <CardDescription>6-month compliance progression</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={areaData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="compliant" stackId="1" fill="hsl(var(--chart-2))" />
                <Area type="monotone" dataKey="nonCompliant" stackId="1" fill="hsl(var(--chart-3))" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Incidents Over Time */}
        <Card>
          <CardHeader>
            <CardTitle>Incidents Trend</CardTitle>
            <CardDescription>MRL and AMU incidents by week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="mrlIncidents" stroke="hsl(var(--chart-1))" />
                <Line type="monotone" dataKey="amuCases" stroke="hsl(var(--chart-2))" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Farm Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Farm Performance Comparison</CardTitle>
          <CardDescription>MRL Compliance vs AMU Reduction across farms</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={farmPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="farm" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="mrlCompliance" fill="hsl(var(--chart-1))" />
              <Bar dataKey="amuReduction" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
