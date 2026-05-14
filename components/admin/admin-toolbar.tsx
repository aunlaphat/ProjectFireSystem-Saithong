"use client"

import { useAdmin } from "./admin-context"
import { LogOut, Settings, Eye, EyeOff, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"

export function AdminToolbar() {
  const { isAdmin, user, logout, isLoading } = useAdmin()
  const [editMode, setEditMode] = useState(true)

  if (isLoading || !isAdmin) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-background border border-border shadow-lg rounded-lg p-2">
      <div className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm font-medium">
        Admin: {user?.name}
      </div>
      
      <Button
        size="sm"
        variant={editMode ? "default" : "outline"}
        onClick={() => setEditMode(!editMode)}
        title={editMode ? "ซ่อนโหมดแก้ไข" : "แสดงโหมดแก้ไข"}
      >
        {editMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
      </Button>

      <Button
        size="sm"
        variant="outline"
        onClick={() => window.location.reload()}
        title="รีเฟรชข้อมูล"
      >
        <RefreshCw className="h-4 w-4" />
      </Button>

      <Button size="sm" variant="outline" asChild>
        <Link href="/admin">
          <Settings className="h-4 w-4 mr-1" />
          แดชบอร์ด
        </Link>
      </Button>

      <Button size="sm" variant="destructive" onClick={logout}>
        <LogOut className="h-4 w-4 mr-1" />
        ออก
      </Button>
    </div>
  )
}
