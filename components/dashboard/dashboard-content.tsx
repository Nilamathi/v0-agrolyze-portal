"use client"
import { useAuth } from "@/hooks/use-auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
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
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { AlertCircle, TrendingUp } from "lucide-react"

const mrlData = [
  { month: "Jan", compliant: 95, nonCompliant: 5 },
  { month: "Feb", compliant: 97, nonCompliant: 3 },
  { month: "Mar", compliant: 94, nonCompliant: 6 },
  { month: "Apr", compliant: 98, nonCompliant: 2 },
  { month: "May", compliant: 96, nonCompliant: 4 },
  { month: "Jun", compliant: 99, nonCompliant: 1 },
]

const amuData = [
  { month: "Jan", usage: 45 },
  { month: "Feb", usage: 42 },
  { month: "Mar", usage: 38 },
  { month: "Apr", usage: 35 },
  { month: "May", usage: 32 },
  { month: "Jun", usage: 28 },
]

const residueData = [
  { name: "Within Limits", value: 92, color: "hsl(var(--chart-2))" },
  { name: "Above Limits", value: 5, color: "hsl(var(--chart-3))" },
  { name: "Pending Review", value: 3, color: "hsl(var(--chart-4))" },
]

export default function DashboardContent() {
  const { user } = useAuth()

  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-balance">Welcome back, {user?.name}</h1>
        <p className="text-muted-foreground">Farm: {user?.farm.name}</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">MRL Compliance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99%</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +2% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">AMU Reduction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">38%</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> -7% decrease overall
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">Active monitoring entries</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-orange-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Pending review
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* MRL Compliance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>MRL Compliance Trend</CardTitle>
            <CardDescription>Monthly compliance rate tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mrlData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="compliant" fill="hsl(var(--chart-2))" />
                <Bar dataKey="nonCompliant" fill="hsl(var(--chart-3))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* AMU Usage Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Antimicrobial Usage Trend</CardTitle>
            <CardDescription>Monthly AMU reduction progress</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={amuData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="usage" stroke="hsl(var(--chart-1))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Residue Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Residue Status Overview</CardTitle>
          <CardDescription>Current distribution of residue levels</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={residueData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {residueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
