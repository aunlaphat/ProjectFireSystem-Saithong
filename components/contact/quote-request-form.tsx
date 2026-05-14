"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FileText, CheckCircle2 } from "lucide-react"
import { quoteRequestTypes } from "@/lib/contact-data"

export function QuoteRequestForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    requestType: "",
    buildingType: "",
    urgency: "",
    details: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    console.log("[v0] Quote request submitted:", formData)

    setIsSubmitted(true)
    setIsLoading(false)

    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        requestType: "",
        buildingType: "",
        urgency: "",
        details: "",
      })
    }, 5000)
  }

  if (isSubmitted) {
    return (
      <Card className="border-border bg-card text-card-foreground">
        <CardContent className="p-8 text-center">
          <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-primary" />
          <h3 className="mb-2 text-xl font-bold text-foreground">ได้รับคำขอแล้ว!</h3>
          <p className="mb-4 text-muted-foreground">
            ทีมงานจะจัดทำใบเสนอราคาและติดต่อกลับภายใน 24 ชั่วโมง
          </p>
          <p className="text-sm text-primary">หมายเลขอ้างอิง: QR-{Date.now().toString().slice(-8)}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border bg-card text-card-foreground">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="quote-name">ชื่อ-นามสกุล *</Label>
              <Input
                id="quote-name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="ระบุชื่อของคุณ"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quote-company">บริษัท/หน่วยงาน</Label>
              <Input
                id="quote-company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="ชื่อบริษัท (ถ้ามี)"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="quote-email">อีเมล *</Label>
              <Input
                id="quote-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quote-phone">เบอร์โทรศัพท์ *</Label>
              <Input
                id="quote-phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="08X-XXX-XXXX"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote-request-type">ประเภทความต้องการ *</Label>
            <Select
              value={formData.requestType}
              onValueChange={(value) => setFormData({ ...formData, requestType: value })}
            >
              <SelectTrigger
                id="quote-request-type"
                className="bg-background hover:bg-muted/50 focus:ring-ring"
              >
                <SelectValue placeholder="เลือกประเภทงาน" />
              </SelectTrigger>
              <SelectContent className="border-border bg-popover text-popover-foreground">
                {quoteRequestTypes.map((type) => (
                  <SelectItem
                    key={type.id}
                    value={type.id}
                    className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                  >
                    {type.label} - {type.description}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote-building-type">ประเภทอาคาร *</Label>
            <Select
              value={formData.buildingType}
              onValueChange={(value) => setFormData({ ...formData, buildingType: value })}
            >
              <SelectTrigger
                id="quote-building-type"
                className="bg-background hover:bg-muted/50 focus:ring-ring"
              >
                <SelectValue placeholder="เลือกประเภทอาคาร" />
              </SelectTrigger>
              <SelectContent className="border-border bg-popover text-popover-foreground">
                <SelectItem
                  value="office"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  อาคารสำนักงาน
                </SelectItem>
                <SelectItem
                  value="factory"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  โรงงาน
                </SelectItem>
                <SelectItem
                  value="warehouse"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  โกดัง/คลังสินค้า
                </SelectItem>
                <SelectItem
                  value="hotel"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  โรงแรม/รีสอร์ท
                </SelectItem>
                <SelectItem
                  value="hospital"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  โรงพยาบาล/คลินิก
                </SelectItem>
                <SelectItem
                  value="retail"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  ร้านค้า/ห้างสรรพสินค้า
                </SelectItem>
                <SelectItem
                  value="restaurant"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  ร้านอาหาร
                </SelectItem>
                <SelectItem
                  value="apartment"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  อพาร์ทเมนต์/คอนโด
                </SelectItem>
                <SelectItem
                  value="school"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  โรงเรียน/สถาบันการศึกษา
                </SelectItem>
                <SelectItem
                  value="other"
                  className="focus:bg-muted focus:text-foreground data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary"
                >
                  อื่นๆ
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>ความเร่งด่วน *</Label>
            <RadioGroup
              value={formData.urgency}
              onValueChange={(value) => setFormData({ ...formData, urgency: value })}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="urgent" id="urgent" />
                <Label htmlFor="urgent" className="cursor-pointer font-normal">
                  เร่งด่วน (ภายใน 3 วัน)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="normal" id="normal" />
                <Label htmlFor="normal" className="cursor-pointer font-normal">
                  ปานกลาง (ภายใน 1 สัปดาห์)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="flexible" id="flexible" />
                <Label htmlFor="flexible" className="cursor-pointer font-normal">
                  ไม่เร่งด่วน (มากกว่า 1 สัปดาห์)
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote-details">รายละเอียดเพิ่มเติม</Label>
            <Textarea
              id="quote-details"
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
              placeholder="ขนาดพื้นที่, จำนวนชั้น, ความต้องการพิเศษ หรือข้อมูลอื่นๆ ที่เป็นประโยชน์..."
              rows={4}
            />
          </div>

          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg" disabled={isLoading}>
            {isLoading ? (
              "กำลังส่ง..."
            ) : (
              <>
                <FileText className="mr-2 h-4 w-4" />
                ขอใบเสนอราคา
              </>
            )}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            เราจะติดต่อกลับภายใน 24 ชั่วโมงในวันทำการ
          </p>
        </form>
      </CardContent>
    </Card>
  )
}