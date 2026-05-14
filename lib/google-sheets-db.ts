// Google Sheets as Database - FREE, no Azure needed!
// Uses Google Sheets API with Service Account (free tier)

export interface SheetRow {
  [key: string]: string | number | boolean | null
}

export interface GoogleSheetsConfig {
  spreadsheetId: string
  clientEmail: string
  privateKey: string
}

// Worksheet names in your Google Sheet
export const WORKSHEETS = {
  PRODUCTS: "Products",
  BLOG: "Blog",
  PORTFOLIO: "Portfolio",
  CONTACTS: "Contacts",
  USERS: "Users",
  SETTINGS: "Settings",
} as const

export class GoogleSheetsDatabase {
  private accessToken: string | null = null
  private tokenExpiry = 0

  constructor(private config: GoogleSheetsConfig) {}

  // Get access token using Service Account
  private async getAccessToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken
    }

    const header = {
      alg: "RS256",
      typ: "JWT",
    }

    const now = Math.floor(Date.now() / 1000)
    const claim = {
      iss: this.config.clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }

    // Create JWT
    const encoder = new TextEncoder()
    const headerB64 = btoa(JSON.stringify(header)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    const claimB64 = btoa(JSON.stringify(claim)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    const signatureInput = `${headerB64}.${claimB64}`

    // Import private key and sign
    const privateKey = this.config.privateKey.replace(/\\n/g, "\n")
    const pemHeader = "-----BEGIN PRIVATE KEY-----"
    const pemFooter = "-----END PRIVATE KEY-----"
    const pemContents = privateKey.replace(pemHeader, "").replace(pemFooter, "").replace(/\s/g, "")
    const binaryKey = Uint8Array.from(atob(pemContents), (c) => c.charCodeAt(0))

    const cryptoKey = await crypto.subtle.importKey(
      "pkcs8",
      binaryKey,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["sign"]
    )

    const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", cryptoKey, encoder.encode(signatureInput))

    const signatureB64 = btoa(String.fromCharCode(...new Uint8Array(signature)))
      .replace(/=/g, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")

    const jwt = `${signatureInput}.${signatureB64}`

    // Exchange JWT for access token
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: jwt,
      }),
    })

    if (!tokenResponse.ok) {
      const error = await tokenResponse.text()
      throw new Error(`Failed to get access token: ${error}`)
    }

    const tokenData = await tokenResponse.json()
    this.accessToken = tokenData.access_token
    this.tokenExpiry = Date.now() + tokenData.expires_in * 1000 - 60000

    return this.accessToken!
  }

  // Read all data from a sheet
  async readSheet(sheetName: string): Promise<SheetRow[]> {
    const token = await this.getAccessToken()
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${encodeURIComponent(sheetName)}`

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to read sheet: ${error}`)
    }

    const data = await response.json()
    const values = data.values as string[][]

    if (!values || values.length === 0) return []

    // First row is headers
    const headers = values[0]
    const rows: SheetRow[] = []

    for (let i = 1; i < values.length; i++) {
      const row: SheetRow = {}
      for (let j = 0; j < headers.length; j++) {
        row[headers[j]] = values[i]?.[j] ?? ""
      }
      rows.push(row)
    }

    return rows
  }

  // Add a new row to a sheet
  async addRow(sheetName: string, data: SheetRow): Promise<void> {
    const token = await this.getAccessToken()

    // Get headers first
    const headersUrl = `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${encodeURIComponent(sheetName)}!1:1`
    const headersResponse = await fetch(headersUrl, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!headersResponse.ok) {
      throw new Error("Failed to get headers")
    }

    const headersData = await headersResponse.json()
    const headers = headersData.values?.[0] || Object.keys(data)

    // Create row values in correct order
    const values = headers.map((header: string) => data[header]?.toString() ?? "")

    // Append the row
    const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${encodeURIComponent(sheetName)}:append?valueInputOption=USER_ENTERED`

    const response = await fetch(appendUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [values] }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to add row: ${error}`)
    }
  }

  // Update a specific row
  async updateRow(sheetName: string, rowIndex: number, data: SheetRow): Promise<void> {
    const token = await this.getAccessToken()

    // Get headers
    const headersUrl = `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${encodeURIComponent(sheetName)}!1:1`
    const headersResponse = await fetch(headersUrl, {
      headers: { Authorization: `Bearer ${token}` },
    })

    const headersData = await headersResponse.json()
    const headers = headersData.values?.[0] || []

    // Create row values
    const values = headers.map((header: string) => data[header]?.toString() ?? "")

    // Update the row (rowIndex + 2 because row 1 is headers, and sheets is 1-indexed)
    const range = `${sheetName}!A${rowIndex + 2}:${String.fromCharCode(65 + headers.length - 1)}${rowIndex + 2}`
    const updateUrl = `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`

    const response = await fetch(updateUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [values] }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to update row: ${error}`)
    }
  }

  // Delete a row (by clearing it)
  async deleteRow(sheetName: string, rowIndex: number): Promise<void> {
    const token = await this.getAccessToken()

    // Get sheet ID for the batchUpdate request
    const metaUrl = `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}`
    const metaResponse = await fetch(metaUrl, {
      headers: { Authorization: `Bearer ${token}` },
    })

    const metaData = await metaResponse.json()
    const sheet = metaData.sheets?.find((s: { properties: { title: string } }) => s.properties.title === sheetName)

    if (!sheet) {
      throw new Error(`Sheet ${sheetName} not found`)
    }

    const sheetId = sheet.properties.sheetId

    // Delete the row
    const batchUrl = `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}:batchUpdate`
    const response = await fetch(batchUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        requests: [
          {
            deleteDimension: {
              range: {
                sheetId,
                dimension: "ROWS",
                startIndex: rowIndex + 1, // +1 for header
                endIndex: rowIndex + 2,
              },
            },
          },
        ],
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to delete row: ${error}`)
    }
  }

  // Find row by field value
  async findRow(sheetName: string, field: string, value: string): Promise<{ row: SheetRow; index: number } | null> {
    const rows = await this.readSheet(sheetName)
    const index = rows.findIndex((row) => row[field] === value)

    if (index === -1) return null

    return { row: rows[index], index }
  }
}

// Singleton instance
let db: GoogleSheetsDatabase | null = null

export function getGoogleSheetsDB(): GoogleSheetsDatabase {
  if (!db) {
    const config: GoogleSheetsConfig = {
      spreadsheetId: process.env.GOOGLE_SHEET_ID || "",
      clientEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "",
      privateKey: process.env.GOOGLE_PRIVATE_KEY || "",
    }

    if (!config.spreadsheetId || !config.clientEmail || !config.privateKey) {
      throw new Error("Google Sheets configuration is incomplete. Check environment variables.")
    }

    db = new GoogleSheetsDatabase(config)
  }

  return db
}

// Export types for use in other files
export interface User {
  id: string
  email: string
  passwordHash: string
  name: string
  role: string
  createdAt: string
  lastLogin: string
}

export interface Product {
  id: string
  name: string
  nameTh: string
  category: string
  description: string
  descriptionTh: string
  price: string
  image: string
  standards: string
  features: string
  specs: string
  status: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  titleTh: string
  excerpt: string
  excerptTh: string
  content: string
  contentTh: string
  image: string
  category: string
  author: string
  publishedAt: string
  status: string
}

export interface PortfolioProject {
  id: string
  title: string
  titleTh: string
  description: string
  descriptionTh: string
  client: string
  location: string
  completedAt: string
  category: string
  images: string
  status: string
}

export interface Contact {
  id: string
  name: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  status: string
  createdAt: string
}
