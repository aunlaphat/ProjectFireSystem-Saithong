"use client"

import React from "react"

import { useState, useRef } from "react"
import Image from "next/image"
import { useAdmin } from "./admin-context"
import { Camera, X, Loader2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EditableImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  onSave?: (newUrl: string) => Promise<void>
  dataId?: string
  dataType?: "product" | "blog" | "portfolio" | "setting"
  fill?: boolean
}

export function EditableImage({
  src,
  alt,
  width,
  height,
  className = "",
  onSave,
  dataId,
  dataType,
  fill = false,
}: EditableImageProps) {
  const { isAdmin } = useAdmin()
  const [isUploading, setIsUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file
    if (!file.type.startsWith("image/")) {
      setError("กรุณาเลือกไฟล์รูปภาพเท่านั้น")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("ไฟล์ต้องมีขนาดไม่เกิน 5MB")
      return
    }

    setError(null)
    setIsUploading(true)

    try {
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload to Vercel Blob
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Upload failed")
      }

      const { url } = await res.json()

      // Save to database if handler provided
      if (onSave) {
        await onSave(url)
      }

      // If dataType and dataId provided, update via API
      if (dataType && dataId) {
        await fetch(`/api/admin/${dataType}/${dataId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: url }),
        })
      }

      setPreviewUrl(url)
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการอัปโหลด")
      setPreviewUrl(null)
    } finally {
      setIsUploading(false)
    }
  }

  const cancelPreview = () => {
    setPreviewUrl(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const displaySrc = previewUrl || src

  if (!isAdmin) {
    // Regular image display for non-admin
    if (fill) {
      return <Image src={displaySrc || "/placeholder.svg"} alt={alt} fill className={className} />
    }
    return <Image src={displaySrc || "/placeholder.svg"} alt={alt} width={width} height={height} className={className} />
  }

  // Admin view with edit capabilities
  return (
    <div className="group relative">
      {fill ? (
        <Image src={displaySrc || "/placeholder.svg"} alt={alt} fill className={className} />
      ) : (
        <Image src={displaySrc || "/placeholder.svg"} alt={alt} width={width} height={height} className={className} />
      )}

      {/* Edit overlay */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          disabled={isUploading}
        />

        {isUploading ? (
          <div className="flex items-center gap-2 text-white">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>กำลังอัปโหลด...</span>
          </div>
        ) : previewUrl ? (
          <div className="flex gap-2">
            <Button size="sm" variant="default" onClick={cancelPreview}>
              <Check className="h-4 w-4 mr-1" />
              บันทึกแล้ว
            </Button>
          </div>
        ) : (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Camera className="h-4 w-4 mr-2" />
            เปลี่ยนรูป
          </Button>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="absolute bottom-2 left-2 right-2 bg-red-500 text-white text-sm p-2 rounded flex items-center justify-between">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Admin badge */}
      <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
        Admin Edit
      </div>
    </div>
  )
}
