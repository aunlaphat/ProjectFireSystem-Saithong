import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import { getGoogleSheetsDB, WORKSHEETS, type User } from "@/lib/google-sheets-db"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "your-secret-key-change-this")
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000 // 7 days

export interface SessionUser {
  id: string
  email: string
  name: string
  role: string
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Create JWT token
export async function createToken(user: SessionUser): Promise<string> {
  return new SignJWT({ user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET)
}

// Verify JWT token
export async function verifyToken(token: string): Promise<SessionUser | null> {
  try {
    const verified = await jwtVerify(token, JWT_SECRET)
    return verified.payload.user as SessionUser
  } catch {
    return null
  }
}

// Set session cookie
export async function setSession(user: SessionUser) {
  const token = await createToken(user)
  const cookieStore = await cookies()

  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_DURATION / 1000,
    path: "/",
  })
}

// Get current session
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get("session")?.value

  if (!token) return null

  return verifyToken(token)
}

// Clear session
export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete("session")
}

// Verify and get session (alias for getSession, used in API routes)
export async function verifySession(): Promise<SessionUser | null> {
  return getSession()
}

// Check if user is authenticated
export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession()
  return session !== null
}

// Check if user is admin
export async function isAdmin(): Promise<boolean> {
  const session = await getSession()
  return session?.role === "admin"
}

// Get user by email from Google Sheets
export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const db = getGoogleSheetsDB()
    const users = await db.readSheet(WORKSHEETS.USERS)
    const user = users.find((u) => u.email === email) as User | undefined
    return user || null
  } catch (error) {
    console.error("Error getting user:", error)
    return null
  }
}

// Create new user in Google Sheets
export async function createUser(email: string, password: string, name: string, role = "user"): Promise<User> {
  const db = getGoogleSheetsDB()
  const passwordHash = await hashPassword(password)

  const user: User = {
    id: Date.now().toString(),
    email,
    passwordHash,
    name,
    role,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  }

  await db.addRow(WORKSHEETS.USERS, user)
  return user
}

// Update user's last login
export async function updateLastLogin(userId: string) {
  try {
    const db = getGoogleSheetsDB()
    const users = await db.readSheet(WORKSHEETS.USERS)
    const userIndex = users.findIndex((u) => u.id === userId)

    if (userIndex >= 0) {
      const user = users[userIndex] as User
      user.lastLogin = new Date().toISOString()
      await db.updateRow(WORKSHEETS.USERS, userIndex, user)
    }
  } catch (error) {
    console.error("Error updating last login:", error)
  }
}
