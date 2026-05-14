import type { MetadataRoute } from "next"
import { getSiteUrl } from "@/lib/site-url"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl()

  // Static pages
  const staticPages = ["", "/products", "/services", "/portfolio", "/standards", "/blog", "/about", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    }),
  )

  // Product categories
  const productCategories = [
    "/products/fire-extinguishers",
    "/products/cabinets",
    "/products/sprinklers",
    "/products/fire-alarms",
    "/products/fire-pumps",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  // Service pages
  const servicePages = [
    "/services/installation",
    "/services/inspection",
    "/services/maintenance",
    "/services/training",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...staticPages, ...productCategories, ...servicePages]
}
