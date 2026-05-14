"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Upload, ImageIcon, Trash2, Copy, Check, Loader2, Search, FolderOpen } from "lucide-react"
import { uploadImage, deleteImage } from "@/hooks/use-sheet-data"

interface UploadedImage {
  url: string
  pathname: string
  filename: string
  size: number
  uploadedAt: string
}

export function ImagesManager() {
  const [images, setImages] = useState<UploadedImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null)

  const fetchImages = useCallback(async () => {
    try {
      const res = await fetch("/api/upload-image")
      const data = await res.json()
      if (data.success) {
        setImages(data.images || [])
      }
    } catch (error) {
      console.error("Error fetching images:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchImages()
  }, [fetchImages])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)

    for (const file of Array.from(files)) {
      try {
        await uploadImage(file, selectedFolder || "uploads")
      } catch (error) {
        console.error("Upload error:", error)
      }
    }

    await fetchImages()
    setUploading(false)
    
    // Reset input
    e.target.value = ""
  }

  const handleDelete = async (url: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return

    try {
      await deleteImage(url)
      setImages((prev) => prev.filter((img) => img.url !== url))
    } catch (error) {
      console.error("Delete error:", error)
    }
  }

  const handleCopyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  // Get unique folders from pathnames
  const folders = Array.from(new Set(images.map((img) => img.pathname.split("/")[0] || "uploads")))

  // Filter images
  const filteredImages = images.filter((img) => {
    const matchesSearch = img.filename.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFolder = !selectedFolder || img.pathname.startsWith(selectedFolder)
    return matchesSearch && matchesFolder
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">Images Management</h2>
          <p className="text-muted-foreground mt-2">
            Upload and manage website images ({images.length} images)
          </p>
        </div>
        <Button asChild disabled={uploading}>
          <label className="cursor-pointer">
            {uploading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Upload className="mr-2 h-4 w-4" />
            )}
            {uploading ? "Uploading..." : "Upload Images"}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search images..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedFolder === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedFolder(null)}
          >
            All
          </Button>
          {folders.map((folder) => (
            <Button
              key={folder}
              variant={selectedFolder === folder ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFolder(folder)}
            >
              <FolderOpen className="mr-1 h-3 w-3" />
              {folder}
            </Button>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Image Gallery</CardTitle>
          <CardDescription>
            All images stored in Vercel Blob Storage. Click to copy URL.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12">
              <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Loading images...</p>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">
                {images.length === 0 ? "No images uploaded yet" : "No images match your search"}
              </p>
              <p className="text-sm">Upload images using the button above</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredImages.map((image) => (
                <div
                  key={image.url}
                  className="group relative aspect-square rounded-lg overflow-hidden border bg-muted"
                >
                  <Image
                    src={image.url}
                    alt={image.filename}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                    <p className="text-white text-xs text-center truncate w-full px-2">
                      {image.filename}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {formatBytes(image.size)}
                    </Badge>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleCopyUrl(image.url)}
                      >
                        {copiedUrl === image.url ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(image.url)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Usage Guide */}
      <Card>
        <CardHeader>
          <CardTitle>How to Use Images</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">1. Upload Image</h4>
              <p className="text-sm text-muted-foreground">
                Click "Upload Images" button and select one or more images. Supported: JPG, PNG, GIF, WEBP (max 5MB).
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">2. Copy URL</h4>
              <p className="text-sm text-muted-foreground">
                Hover over image and click copy button to get the image URL.
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">3. Use in Google Sheets</h4>
              <p className="text-sm text-muted-foreground">
                Paste the URL in the "image" column of Products, Blog, or Portfolio sheets.
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">4. Automatic Display</h4>
              <p className="text-sm text-muted-foreground">
                The website will automatically display the image from the URL.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
