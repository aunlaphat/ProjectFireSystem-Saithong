"use client"

import { Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLanguage } from "@/components/language-provider"

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 hover:!bg-muted hover:!text-foreground"
          aria-label="Change language"
        >
          <Languages className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground border-border">
        <DropdownMenuItem
          onClick={() => setLocale("th")}
          className={
            locale === "th"
              ? "bg-primary/10 text-primary focus:bg-primary/10 focus:text-primary"
              : "focus:bg-muted focus:text-foreground"
          }
        >
          <span className="mr-2">🇹🇭</span>
          ไทย
        </DropdownMenuItem>

       <DropdownMenuItem
          onClick={() => setLocale("en")}
          className={
            locale === "en"
              ? "bg-primary/10 text-primary focus:bg-primary/10 focus:text-primary"
              : "focus:bg-muted focus:text-foreground"
          }
        >
          <span className="mr-2">🇬🇧</span>
          English
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}