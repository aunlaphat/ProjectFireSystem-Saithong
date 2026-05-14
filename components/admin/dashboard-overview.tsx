"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, FileText, Briefcase, MessageSquare, Loader2, ExternalLink, AlertCircle, CheckCircle } from "lucide-react"
import { useSheetData } from "@/hooks/use-sheet-data"
import type { Product, BlogPost, PortfolioProject, ContactSubmission } from "@/lib/google-sheets-db"
import Link from "next/link"

export function DashboardOverview() {
  const { data: products, isLoading: loadingProducts } = useSheetData<Product>("products")
  const { data: posts, isLoading: loadingPosts } = useSheetData<BlogPost>("blog")
  const { data: projects, isLoading: loadingProjects } = useSheetData<PortfolioProject>("portfolio")
  const { data: contacts, isLoading: loadingContacts } = useSheetData<ContactSubmission>("contacts")

  const isLoading = loadingProducts || loadingPosts || loadingProjects || loadingContacts
  
  const newContacts = contacts.filter((c) => !c.status || c.status === "new").length
  const recentContacts = contacts.slice(0, 3)

  const cards = [
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
      description: "Active products in catalog",
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
      href: "#",
      tab: "products",
    },
    {
      title: "Blog Posts",
      value: posts.length,
      icon: FileText,
      description: "Published articles",
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950",
      href: "#",
      tab: "blog",
    },
    {
      title: "Portfolio Projects",
      value: projects.length,
      icon: Briefcase,
      description: "Completed projects",
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
      href: "#",
      tab: "portfolio",
    },
    {
      title: "Contact Submissions",
      value: contacts.length,
      icon: MessageSquare,
      description: `${newContacts} new inquiries`,
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950",
      href: "#",
      tab: "contacts",
      highlight: newContacts > 0,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Dashboard Overview</h2>
        <p className="text-muted-foreground mt-2">Welcome back! Here is your website summary.</p>
      </div>

      {/* Status Card */}
      <Card className="border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-950/50">
        <CardContent className="flex items-center gap-4 py-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
          <div className="flex-1">
            <h3 className="font-semibold text-green-800 dark:text-green-200">Google Sheets Connected</h3>
            <p className="text-sm text-green-700 dark:text-green-300">Your database is working. Data syncs automatically.</p>
          </div>
          <Button variant="outline" size="sm" asChild className="border-green-300">
            <a href="https://sheets.google.com" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Open Sheets
            </a>
          </Button>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, index) => (
          <Card key={index} className={card.highlight ? "ring-2 ring-orange-500" : ""}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <div className={`h-8 w-8 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              ) : (
                <>
                  <div className="text-3xl font-bold">{card.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Links */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
            <CardDescription>View your website pages</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: "Products Page", href: "/products" },
              { label: "Services Page", href: "/services" },
              { label: "Portfolio Page", href: "/portfolio" },
              { label: "Standards Page", href: "/standards" },
              { label: "Blog Page", href: "/blog" },
              { label: "Contact Page", href: "/contact" },
            ].map((link) => (
              <Button key={link.href} variant="outline" className="w-full justify-start" asChild>
                <Link href={link.href} target="_blank">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  {link.label}
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Recent Contacts */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Contacts</CardTitle>
            <CardDescription>Latest customer inquiries</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingContacts ? (
              <div className="text-center py-8">
                <Loader2 className="h-6 w-6 mx-auto animate-spin text-muted-foreground" />
              </div>
            ) : recentContacts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No contacts yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentContacts.map((contact) => (
                  <div key={contact.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-semibold text-primary">
                        {contact.name?.charAt(0).toUpperCase() || "?"}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{contact.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{contact.email}</p>
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        {contact.message?.slice(0, 60)}...
                      </p>
                    </div>
                    {(!contact.status || contact.status === "new") && (
                      <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded">New</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Help Card */}
      <Card className="border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/50">
        <CardContent className="flex items-start gap-4 py-4">
          <AlertCircle className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-800 dark:text-blue-200">Need Help?</h3>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              Edit data directly in Google Sheets or use the tabs above. Changes will reflect on your website automatically.
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-2">
              <strong>Tip:</strong> Use the Images tab to upload photos, then copy the URL to use in Products, Blog, or Portfolio.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
