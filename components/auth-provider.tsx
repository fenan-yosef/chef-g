"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { getCurrentUser, signOutUser as serverSignOutUser } from "@/actions/auth"
import { type User as AuthUser } from "@/lib/types" // Use a custom User type

type UserProfile = {
  role?: "admin" | "user"
  displayName?: string
  email?: string
}

type AuthContextType = {
  user: AuthUser | null // Changed from firebase.User to custom AuthUser
  profile: UserProfile | null // Profile is now part of AuthUser
  loading: boolean
  signOutUser: () => Promise<void>
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true)
      const currentUser = await getCurrentUser()
      setUser(currentUser)
      setProfile(currentUser ? { role: currentUser.role, displayName: currentUser.displayName, email: currentUser.email } : null)
      setLoading(false)
    }
    fetchUser()
    // We need to re-fetch user on path change to reflect sign-in/out
    // For a more robust solution, consider a global state manager or a dedicated session hook
  }, []) // Removed dependency on auth, now relies on initial load or manual refresh

  const signOutUser = async () => {
    await serverSignOutUser()
    setUser(null)
    setProfile(null)
  }

  const value = useMemo(
    () => ({
      user,
      profile, // profile is now derived from user
      loading,
      signOutUser,
      isAdmin: (user?.role ?? "user") === "admin", // Check user.role directly
    }),
    [user, loading] // Removed profile from dependencies as it's derived
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
