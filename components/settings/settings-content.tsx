"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Eye, Globe } from "lucide-react"

export default function SettingsContent() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    mrlAlerts: true,
    amuAlerts: true,
    theme: "light",
    dataRetention: "12",
  })
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    console.log("[v0] Settings saved:", settings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-balance">Settings</h1>
        <p className="text-muted-foreground">Configure application preferences</p>
      </div>

      {saved && (
        <div className="flex gap-2 p-4 rounded-md bg-green-50 text-green-900 border border-green-200">
          <p>Settings saved successfully!</p>
        </div>
      )}

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </CardTitle>
          <CardDescription>Manage alert preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications">Email Notifications</Label>
            <Switch
              id="email-notifications"
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="mrl-alerts">MRL Compliance Alerts</Label>
            <Switch
              id="mrl-alerts"
              checked={settings.mrlAlerts}
              onCheckedChange={(checked) => setSettings({ ...settings, mrlAlerts: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="amu-alerts">AMU Usage Alerts</Label>
            <Switch
              id="amu-alerts"
              checked={settings.amuAlerts}
              onCheckedChange={(checked) => setSettings({ ...settings, amuAlerts: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Display */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Display
          </CardTitle>
          <CardDescription>Customize appearance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="theme">Theme</Label>
            <Select value={settings.theme} onValueChange={(value) => setSettings({ ...settings, theme: value })}>
              <SelectTrigger id="theme">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Data Management
          </CardTitle>
          <CardDescription>Configure data handling</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="retention">Data Retention Period (Months)</Label>
            <Select
              value={settings.dataRetention}
              onValueChange={(value) => setSettings({ ...settings, dataRetention: value })}
            >
              <SelectTrigger id="retention">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 Months</SelectItem>
                <SelectItem value="6">6 Months</SelectItem>
                <SelectItem value="12">12 Months</SelectItem>
                <SelectItem value="24">24 Months</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="w-full">
        Save All Settings
      </Button>
    </div>
  )
}
