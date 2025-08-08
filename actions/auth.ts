"use server"

import { sql } from "@/lib/db"
import bcrypt from "bcryptjs"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const SESSION_COOKIE_NAME = "cake_shop_session"

export async function signUp(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const displayName = formData.get("name") as string

  if (!email || !password) {
    return { success: false, message: "Email and password are required." }
  }

  try {
    const existingUser = await sql`SELECT id FROM users WHERE email = ${email}`
    if (existingUser.length > 0) {
      return { success: false, message: "User with this email already exists." }
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const [newUser] = await sql`
      INSERT INTO users (email, password_hash, display_name, role, created_at, updated_at)
      VALUES (${email}, ${hashedPassword}, ${displayName || null}, 'user', NOW(), NOW())
      RETURNING id, email, display_name, role
    `

    cookies().set(SESSION_COOKIE_NAME, newUser.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    })

    return { success: true, message: "Account created successfully!" }
  } catch (error: any) {
    console.error("Sign up error:", error)
    return { success: false, message: error.message || "Failed to create account." }
  }
}

export async function signIn(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { success: false, message: "Email and password are required." }
  }

  try {
    const [user] = await sql`SELECT id, email, password_hash, display_name, role FROM users WHERE email = ${email}`

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return { success: false, message: "Invalid credentials." }
    }

    cookies().set(SESSION_COOKIE_NAME, user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    })

    return { success: true, message: "Signed in successfully!" }
  } catch (error: any) {
    console.error("Sign in error:", error)
    return { success: false, message: error.message || "Failed to sign in." }
  }
}

export async function signOutUser() {
  cookies().delete(SESSION_COOKIE_NAME)
  redirect("/auth")
}

export async function getCurrentUser() {
  const userId = cookies().get(SESSION_COOKIE_NAME)?.value
  if (!userId) return null

  try {
    const [user] = await sql`SELECT id, email, display_name, role FROM users WHERE id = ${userId}`
    if (!user) {
      cookies().delete(SESSION_COOKIE_NAME) // Clear invalid session
      return null
    }
    return {
      id: user.id,
      email: user.email,
      displayName: user.display_name,
      role: user.role,
    }
  } catch (error) {
    console.error("Error fetching current user:", error)
    cookies().delete(SESSION_COOKIE_NAME) // Clear session on error
    return null
  }
}
