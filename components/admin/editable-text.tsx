"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { useAdmin } from "./admin-context"
import { Pencil, Check, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface EditableTextProps {
  value: string
  onSave?: (newValue: string) => Promise<void>
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div"
  className?: string
  multiline?: boolean
  placeholder?: string
  dataId?: string
  dataType?: "product" | "blog" | "portfolio" | "setting"
  field?: string
}

export function EditableText({
  value,
  onSave,
  as: Component = "span",
  className = "",
  multiline = false,
  placeholder = "คลิกเพื่อแก้ไข",
  dataId,
  dataType,
  field,
}: EditableTextProps) {
  const { isAdmin } = useAdmin()
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  useEffect(() => {
    setEditValue(value)
  }, [value])

  const handleSave = async () => {
    if (editValue === value) {
      setIsEditing(false)
      return
    }

    setIsSaving(true)
    setError(null)

    try {
      if (onSave) {
        await onSave(editValue)
      }

      if (dataType && dataId && field) {
        await fetch(`/api/admin/${dataType}/${dataId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ [field]: editValue }),
        })
      }

      setIsEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด")
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    setEditValue(value)
    setIsEditing(false)
    setError(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !multiline) {
      e.preventDefault()
      handleSave()
    }
    if (e.key === "Escape") {
      handleCancel()
    }
  }

  if (!isAdmin) {
    return <Component className={className}>{value || placeholder}</Component>
  }

  if (isEditing) {
    return (
      <div className="inline-flex items-center gap-2 w-full">
        {multiline ? (
          <Textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="min-h-[100px]"
            disabled={isSaving}
          />
        ) : (
          <Input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isSaving}
          />
        )}
        <div className="flex gap-1">
          {isSaving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Button size="icon" variant="ghost" onClick={handleSave} className="h-8 w-8">
                <Check className="h-4 w-4 text-green-600" />
              </Button>
              <Button size="icon" variant="ghost" onClick={handleCancel} className="h-8 w-8">
                <X className="h-4 w-4 text-red-600" />
              </Button>
            </>
          )}
        </div>
        {error && <span className="text-red-500 text-sm">{error}</span>}
      </div>
    )
  }

  return (
    <div className="group inline-flex items-center gap-2 cursor-pointer hover:bg-muted/50 rounded px-1 -mx-1">
      <Component className={className} onClick={() => setIsEditing(true)}>
        {value || <span className="text-muted-foreground italic">{placeholder}</span>}
      </Component>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => setIsEditing(true)}
        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Pencil className="h-3 w-3" />
      </Button>
    </div>
  )
}
