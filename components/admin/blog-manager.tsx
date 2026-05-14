"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Search, FileText, Pencil, Trash2, Loader2, ExternalLink, Upload, Calendar } from "lucide-react"
import { useSheetData, addSheetRow, updateSheetRow, deleteSheetRow, uploadImage } from "@/hooks/use-sheet-data"
import type { BlogPost } from "@/lib/google-sheets-db"

export function BlogManager() {
  const { data: posts, isLoading, mutate } = useSheetData<BlogPost>("blog", { all: true })
  const [searchQuery, setSearchQuery] = useState("")
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)

  const filteredPosts = posts.filter(
    (post) =>
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.titleTh?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)

    const formData = new FormData(e.currentTarget)
    const title = formData.get("title") as string
    const data = {
      slug: formData.get("slug") as string || title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      title,
      titleTh: formData.get("titleTh") as string,
      excerpt: formData.get("excerpt") as string,
      excerptTh: formData.get("excerptTh") as string,
      content: formData.get("content") as string,
      contentTh: formData.get("contentTh") as string,
      image: formData.get("image") as string,
      category: formData.get("category") as string,
      author: formData.get("author") as string,
      publishedAt: formData.get("publishedAt") as string,
      status: formData.get("status") as string,
    }

    try {
      if (editingPost?.id) {
        await updateSheetRow("blog", editingPost.id, data)
      } else {
        await addSheetRow("blog", { ...data, id: `blog-${Date.now()}` })
      }
      await mutate()
      setIsDialogOpen(false)
      setEditingPost(null)
    } catch (error) {
      console.error("Error saving post:", error)
      alert("Failed to save post")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return

    try {
      await deleteSheetRow("blog", id)
      await mutate()
    } catch (error) {
      console.error("Error deleting post:", error)
      alert("Failed to delete post")
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    try {
      const url = await uploadImage(file, "blog")
      const imageInput = document.querySelector('input[name="image"]') as HTMLInputElement
      if (imageInput) imageInput.value = url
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
          <h2 className="text-3xl font-bold">Blog Management</h2>
          <p className="text-muted-foreground mt-2">Manage blog posts ({posts.length} posts)</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingPost(null); setIsDialogOpen(true); }}>
              <Plus className="mr-2 h-4 w-4" />
              New Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPost ? "Edit Post" : "New Blog Post"}</DialogTitle>
              <DialogDescription>
                {editingPost ? "Update blog post" : "Create a new blog post"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <Tabs defaultValue="basic">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="media">Media & SEO</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Title (EN)</label>
                      <Input name="title" defaultValue={editingPost?.title} required />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Title (TH)</label>
                      <Input name="titleTh" defaultValue={editingPost?.titleTh} required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">URL Slug</label>
                      <Input name="slug" defaultValue={editingPost?.slug} placeholder="auto-generated-from-title" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Category</label>
                      <Input name="category" defaultValue={editingPost?.category} placeholder="knowledge, news, tips..." />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium">Author</label>
                      <Input name="author" defaultValue={editingPost?.author || "Admin"} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Published Date</label>
                      <Input type="date" name="publishedAt" defaultValue={editingPost?.publishedAt || new Date().toISOString().split("T")[0]} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Status</label>
                      <select name="status" defaultValue={editingPost?.status || "published"} className="w-full h-10 px-3 rounded-md border border-input bg-background">
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="content" className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm font-medium">Excerpt (EN)</label>
                    <textarea name="excerpt" defaultValue={editingPost?.excerpt} rows={2} className="w-full px-3 py-2 rounded-md border border-input bg-background" placeholder="Brief summary..." />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Excerpt (TH)</label>
                    <textarea name="excerptTh" defaultValue={editingPost?.excerptTh} rows={2} className="w-full px-3 py-2 rounded-md border border-input bg-background" placeholder="บทคัดย่อ..." />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Content (EN)</label>
                    <textarea name="content" defaultValue={editingPost?.content} rows={6} className="w-full px-3 py-2 rounded-md border border-input bg-background" placeholder="Full article content..." />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Content (TH)</label>
                    <textarea name="contentTh" defaultValue={editingPost?.contentTh} rows={6} className="w-full px-3 py-2 rounded-md border border-input bg-background" placeholder="เนื้อหาบทความ..." />
                  </div>
                </TabsContent>

                <TabsContent value="media" className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm font-medium">Featured Image</label>
                    <div className="flex gap-2">
                      <Input name="image" defaultValue={editingPost?.image} placeholder="https://..." className="flex-1" />
                      <Button type="button" variant="outline" asChild disabled={uploadingImage}>
                        <label className="cursor-pointer">
                          {uploadingImage ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                      </Button>
                    </div>
                  </div>
                  {editingPost?.image && (
                    <div className="relative aspect-video w-full max-w-md rounded-lg overflow-hidden border">
                      <Image src={editingPost.image} alt="Preview" fill className="object-cover" />
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {editingPost ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Blog Posts</CardTitle>
          <CardDescription>View and manage all published articles</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search posts..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Loading posts...</p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">{posts.length === 0 ? "No blog posts yet" : "No posts match your search"}</p>
              <p className="text-sm">Add posts in Google Sheet or use the New Post button</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                  <div className="relative h-16 w-24 rounded-lg overflow-hidden bg-muted shrink-0">
                    {post.image ? (
                      <Image src={post.image} alt={post.title} fill className="object-cover" />
                    ) : (
                      <div className="flex items-center justify-center h-full"><FileText className="h-6 w-6 text-muted-foreground" /></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold truncate">{post.titleTh || post.title}</h4>
                      <Badge variant={post.status === "published" ? "default" : "secondary"}>{post.status || "draft"}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{post.excerpt || post.excerptTh}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{post.publishedAt}</span>
                      {post.category && <Badge variant="outline" className="text-xs">{post.category}</Badge>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" /></a>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { setEditingPost(post); setIsDialogOpen(true); }}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(post.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
