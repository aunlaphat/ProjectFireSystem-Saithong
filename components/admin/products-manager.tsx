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
import { Plus, Search, Package, Pencil, Trash2, Loader2, ExternalLink, Upload } from "lucide-react"
import { useSheetData, addSheetRow, updateSheetRow, deleteSheetRow, uploadImage } from "@/hooks/use-sheet-data"
import type { Product } from "@/lib/google-sheets-db"

export function ProductsManager() {
  const { data: products, isLoading, mutate } = useSheetData<Product>("products", { all: true })
  const [searchQuery, setSearchQuery] = useState("")
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)

  const filteredProducts = products.filter(
    (product) =>
      product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.nameTh?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name") as string,
      nameTh: formData.get("nameTh") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
      descriptionTh: formData.get("descriptionTh") as string,
      price: formData.get("price") as string,
      image: formData.get("image") as string,
      standards: formData.get("standards") as string,
      features: formData.get("features") as string,
      specs: formData.get("specs") as string,
      status: formData.get("status") as string,
    }

    try {
      if (editingProduct?.id) {
        await updateSheetRow("products", editingProduct.id, data)
      } else {
        await addSheetRow("products", { ...data, id: `prod-${Date.now()}` })
      }
      await mutate()
      setIsDialogOpen(false)
      setEditingProduct(null)
    } catch (error) {
      console.error("Error saving product:", error)
      alert("Failed to save product")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return

    try {
      await deleteSheetRow("products", id)
      await mutate()
    } catch (error) {
      console.error("Error deleting product:", error)
      alert("Failed to delete product")
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    try {
      const url = await uploadImage(file, "products")
      // Update the image input
      const imageInput = document.querySelector('input[name="image"]') as HTMLInputElement
      if (imageInput) {
        imageInput.value = url
      }
    } catch (error) {
      console.error("Error uploading image:", error)
      alert("Failed to upload image")
    } finally {
      setUploadingImage(false)
    }
  }

  const openAddDialog = () => {
    setEditingProduct(null)
    setIsDialogOpen(true)
  }

  const openEditDialog = (product: Product) => {
    setEditingProduct(product)
    setIsDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Products Management</h2>
          <p className="text-muted-foreground mt-2">
            Manage fire safety products catalog ({products.length} products)
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
              <DialogDescription>
                {editingProduct ? "Update product information" : "Add a new product to your catalog"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <Tabs defaultValue="basic">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="media">Media</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Name (EN)</label>
                      <Input name="name" defaultValue={editingProduct?.name} required />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Name (TH)</label>
                      <Input name="nameTh" defaultValue={editingProduct?.nameTh} required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Category</label>
                      <Input name="category" defaultValue={editingProduct?.category} placeholder="extinguisher, cabinet, sprinkler..." />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Price (THB)</label>
                      <Input name="price" defaultValue={editingProduct?.price} placeholder="2500" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Status</label>
                    <select name="status" defaultValue={editingProduct?.status || "published"} className="w-full h-10 px-3 rounded-md border border-input bg-background">
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </TabsContent>

                <TabsContent value="details" className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm font-medium">Description (EN)</label>
                    <textarea name="description" defaultValue={editingProduct?.description} rows={3} className="w-full px-3 py-2 rounded-md border border-input bg-background" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description (TH)</label>
                    <textarea name="descriptionTh" defaultValue={editingProduct?.descriptionTh} rows={3} className="w-full px-3 py-2 rounded-md border border-input bg-background" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Standards (comma separated)</label>
                    <Input name="standards" defaultValue={editingProduct?.standards} placeholder="มอก., NFPA, UL" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Features (comma separated)</label>
                    <Input name="features" defaultValue={editingProduct?.features} placeholder="ใช้งานง่าย, ทนทาน" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Specifications</label>
                    <textarea name="specs" defaultValue={editingProduct?.specs} rows={2} className="w-full px-3 py-2 rounded-md border border-input bg-background" placeholder="ขนาด: 10LB, น้ำหนัก: 8kg" />
                  </div>
                </TabsContent>

                <TabsContent value="media" className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm font-medium">Image URL</label>
                    <div className="flex gap-2">
                      <Input name="image" defaultValue={editingProduct?.image} placeholder="https://..." className="flex-1" />
                      <Button type="button" variant="outline" asChild disabled={uploadingImage}>
                        <label className="cursor-pointer">
                          {uploadingImage ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Paste URL or upload image</p>
                  </div>
                  {editingProduct?.image && (
                    <div className="relative aspect-video w-full max-w-sm rounded-lg overflow-hidden border">
                      <Image src={editingProduct.image} alt="Preview" fill className="object-cover" />
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {editingProduct ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Products</CardTitle>
          <CardDescription>View and manage all products in your catalog</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Loading products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">
                {products.length === 0 ? "No products yet" : "No products match your search"}
              </p>
              <p className="text-sm">
                {products.length === 0 ? "Add products in Google Sheet or use the Add button above" : "Try a different search term"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted shrink-0">
                    {product.image ? (
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Package className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold truncate">{product.nameTh || product.name}</h4>
                      <Badge variant={product.status === "published" ? "default" : "secondary"}>
                        {product.status || "draft"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{product.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {product.category && <Badge variant="outline">{product.category}</Badge>}
                      {product.price && <span className="text-sm font-medium text-primary">{Number(product.price).toLocaleString()} THB</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <a href={`/products/${product.id}`} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)}>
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
