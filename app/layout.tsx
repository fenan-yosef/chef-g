import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/navbar"
import { Providers } from "@/components/providers"

export const metadata: Metadata = {
  title: "Sweet Crumbs — Cake Shop",
  description: "Browse and order delicious cakes. Admins can manage products and orders.",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}
