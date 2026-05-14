"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Search, Briefcase, Pencil, Trash2, Loader2, ExternalLink, Upload, MapPin, Calendar } from "lucide-react"
import { useSheetData, addSheetRow, updateSheetRow, deleteSheetRow, uploadImage } from "@/hooks/use-sheet-data"
import type { PortfolioProject } from "@/lib/google-sheets-db"

export function PortfolioManager() {
  const { data: projects, isLoading, mutate } = useSheetData<PortfolioProject>("portfolio", { all: true })
  const [searchQuery, setSearchQuery] = useState("")
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)

  const filteredProjects = projects.filter(
    (project) =>
      project.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.titleTh?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      title: formData.get("title") as string,
      titleTh: formData.get("titleTh") as string,
      description: formData.get("description") as string,
      descriptionTh: formData.get("descriptionTh") as string,
      client: formData.get("client") as string,
      location: formData.get("location") as string,
      completedAt: formData.get("completedAt") as string,
      category: formData.get("category") as string,
      images: formData.get("images") as string,
      status: formData.get("status") as string,
    }

    try {
      if (editingProject?.id) {
        await updateSheetRow("portfolio", editingProject.id, data)
      } else {
        await addSheetRow("portfolio", { ...data, id: `port-${Date.now()}` })
      }
      await mutate()
      setIsDialogOpen(false)
      setEditingProject(null)
    } catch (error) {
      console.error("Error saving project:", error)
      alert("Failed to save project")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return

    try {
      await deleteSheetRow("portfolio", id)
      await mutate()
    } catch (error) {
      console.error("Error deleting project:", error)
      alert("Failed to delete project")
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    try {
      const url = await uploadImage(file, "portfolio")
      const imagesInput = document.querySelector('textarea[name="images"]') as HTMLTextAreaElement
      if (imagesInput) {
        imagesInput.value = imagesInput.value ? `${imagesInput.value}\n${url}` : url
      }
    } catch (error) {
      console.error("Error uploading image:", error)
      alert("Failed to upload image")
    } finally {
      setUploadingImage(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Portfolio Management</h2>
          <p className="text-muted-foreground mt-2">Manage completed projects ({projects.length} projects)</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingProject(null); setIsDialogOpen(true); }}>
              <Plus className="mr-2 h-4 w-4" />
              Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProject ? "Edit Project" : "New Project"}</DialogTitle>
              <DialogDescription>
                {editingProject ? "Update project information" : "Add a completed project to showcase"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Title (EN)</label>
                  <Input name="title" defaultValue={editingProject?.title} required />
                </div>
                <div>
                  <label className="text-sm font-medium">Title (TH)</label>
                  <Input name="titleTh" defaultValue={editingProject?.titleTh} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Client</label>
                  <Input name="client" defaultValue={editingProject?.client} placeholder="Company name" />
                </div>
                <div>
                  <label className="text-sm font-medium">Location</label>
                  <Input name="location" defaultValue={editingProject?.location} placeholder="Bangkok, Thailand" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <Input name="category" defaultValue={editingProject?.category} placeholder="factory, office, hotel..." />
                </div>
                <div>
                  <label className="text-sm font-medium">Completed Date</label>
                  <Input type="date" name="completedAt" defaultValue={editingProject?.completedAt} />
                </div>
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <select name="status" defaultValue={editingProject?.status || "published"} className="w-full h-10 px-3 rounded-md border border-input bg-background">
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Description (EN)</label>
                <textarea name="description" defaultValue={editingProject?.description} rows={3} className="w-full px-3 py-2 rounded-md border border-input bg-background" />
              </div>
              <div>
                <label className="text-sm font-medium">Description (TH)</label>
                <textarea name="descriptionTh" defaultValue={editingProject?.descriptionTh} rows={3} className="w-full px-3 py-2 rounded-md border border-input bg-background" />
              </div>
              <div>
                <label className="text-sm font-medium">Images (one URL per line)</label>
                <div className="flex gap-2 mb-2">
                  <Button type="button" variant="outline" size="sm" asChild disabled={uploadingImage}>
                    <label className="cursor-pointer">
                      {uploadingImage ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                      Upload Image
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </Button>
                </div>
                <textarea name="images" defaultValue={editingProject?.images} rows={4} className="w-full px-3 py-2 rounded-md border border-input bg-background font-mono text-sm" placeholder="https://image1.jpg&#10;https://image2.jpg" />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {editingProject ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Projects</CardTitle>
          <CardDescription>View and manage portfolio projects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search projects..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Loading projects...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">{projects.length === 0 ? "No projects yet" : "No projects match your search"}</p>
              <p className="text-sm">Add projects in Google Sheet or use the Add button</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredProjects.map((project) => {
                const firstImage = project.images?.split("\n")[0]
                return (
                  <div key={project.id} className="rounded-lg border overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative aspect-video bg-muted">
                      {firstImage ? (
                        <Image src={firstImage} alt={project.title} fill className="object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full"><Briefcase className="h-8 w-8 text-muted-foreground" /></div>
                      )}
                      <Badge className="absolute top-2 right-2" variant={project.status === "published" ? "default" : "secondary"}>
                        {project.status || "draft"}
                      </Badge>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold truncate">{project.titleTh || project.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{project.client}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{project.location}</span>
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{project.completedAt}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <Button variant="outline" size="sm" asChild>
                          <a href={`/portfolio#${project.id}`} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-3 w-3 mr-1" />View</a>
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => { setEditingProject(project); setIsDialogOpen(true); }}>
                          <Pencil className="h-3 w-3 mr-1" />Edit
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(project.id)}>
                          <Trash2 className="h-3 w-3 mr-1 text-destructive" />Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
