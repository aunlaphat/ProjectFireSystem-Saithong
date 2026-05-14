"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { portfolios, portfolioCategories } from "@/lib/portfolio-data"
import { Building2, MapPin, Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredPortfolios =
    selectedCategory === "all" ? portfolios : portfolios.filter((portfolio) => portfolio.category === selectedCategory)

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            ผลงานของเรา <span className="text-primary">โครงการที่ประสบความสำเร็จ</span>
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">
            ลูกค้ามากกว่า 800 รายไว้วางใจให้เราดูแลระบบป้องกันอัคคีภัย ในโครงการต่างๆ มากกว่า 1,500 โครงการ
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {portfolioCategories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={selectedCategory === category.id ? "bg-primary" : "bg-transparent"}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredPortfolios.map((portfolio, index) => (
            <motion.div
              key={portfolio.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="group overflow-hidden border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <Link href={`/portfolio/${portfolio.id}`}>
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={portfolio.image || "/placeholder.svg?height=400&width=600"}
                      alt={portfolio.title}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary text-primary-foreground">
                        {portfolioCategories.find((c) => c.id === portfolio.category)?.name}
                      </Badge>
                    </div>
                  </div>
                </Link>

                <div className="p-6 flex-grow flex flex-col">
                  <Link href={`/portfolio/${portfolio.id}`}>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {portfolio.title}
                    </h3>
                  </Link>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{portfolio.location}</span>
                    </div>
                    {portfolio.area && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        <span>{portfolio.area}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{portfolio.completionDate}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 line-clamp-2 flex-grow">{portfolio.description}</p>

                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href={`/portfolio/${portfolio.id}`}>
                      ดูรายละเอียด
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
