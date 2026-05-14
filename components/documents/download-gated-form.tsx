"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { FileCheck, Download, Lock, CheckCircle2 } from "lucide-react"

interface DownloadGatedFormProps {
  document: {
    id: string
    title: string
    description: string
    fileUrl: string
    fileSize: string
  }
}

export function DownloadGatedForm({ document }: DownloadGatedFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    acceptNewsletter: false,
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call to save lead
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In production, this would save to database
    console.log("[v0] Lead captured:", formData)

    setIsSubmitted(true)
    setIsLoading(false)

    // Auto download after 2 seconds
    setTimeout(() => {
      window.location.href = document.fileUrl
    }, 2000)
  }

  if (isSubmitted) {
    return (
      <Card className="border-green-200 bg-green-50">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="h-16 w-16 text-green-600" />
          </div>
          <CardTitle className="text-green-900">ขอบคุณครับ!</CardTitle>
          <CardDescription className="text-green-800">การดาวน์โหลดจะเริ่มอัตโนมัติในอีกสักครู่...</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button asChild className="bg-green-600 hover:bg-green-700">
            <a href={document.fileUrl} download>
              <Download className="h-4 w-4 mr-2" />
              ดาวน์โหลดทันที
            </a>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <FileCheck className="h-8 w-8 text-primary" />
          <Lock className="h-5 w-5 text-amber-600" />
        </div>
        <CardTitle className="text-2xl">{document.title}</CardTitle>
        <CardDescription>{document.description}</CardDescription>
        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
          <span>ขนาดไฟล์: {document.fileSize}</span>
          <span>•</span>
          <span>รูปแบบ: PDF</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-900">
            <strong>ดาวน์โหลดฟรี!</strong> กรุณากรอกข้อมูลเพื่อรับเอกสาร และรับข้อมูลโปรโมชั่นพิเศษในอนาคต
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">ชื่อ-นามสกุล *</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="ระบุชื่อของคุณ"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">อีเมล *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">เบอร์โทรศัพท์ *</Label>
            <Input
              id="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="08X-XXX-XXXX"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">บริษัท/หน่วยงาน (ถ้ามี)</Label>
            <Input
              id="company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="ชื่อบริษัทของคุณ"
            />
          </div>

          <div className="flex items-start space-x-2 pt-2">
            <Checkbox
              id="newsletter"
              checked={formData.acceptNewsletter}
              onCheckedChange={(checked) => setFormData({ ...formData, acceptNewsletter: checked as boolean })}
            />
            <Label htmlFor="newsletter" className="text-sm font-normal leading-relaxed cursor-pointer">
              รับข่าวสารและโปรโมชั่นพิเศษทางอีเมล
            </Label>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading ? (
              "กำลังประมวลผล..."
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                ดาวน์โหลดฟรี
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">ข้อมูลของคุณจะถูกเก็บเป็นความลับและใช้เพื่อการติดต่อเท่านั้น</p>
        </form>
      </CardContent>
    </Card>
  )
}
