"use client"

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"
import { AuthProvider } from "./auth-provider"
import { ReactNode } from "react"

// Chakra UI v3 system-based theming
const config = defineConfig({
  globalCss: {
    "html, body": {
      backgroundColor: "white",
      color: "gray.800",
    },
  },
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#f7f6f2" },
          100: { value: "#ece9de" },
          200: { value: "#ddd7c4" },
          300: { value: "#cec4a9" },
          400: { value: "#b9a77f" },
          500: { value: "#a78b5b" },
          600: { value: "#8f7342" },
          700: { value: "#735a33" },
          800: { value: "#5a4527" },
          900: { value: "#46351e" },
        },
      },
      fonts: {
        heading: { value: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif" },
        body: { value: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif" },
      },
    },
  },
})

const system = createSystem(defaultConfig, config)

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <AuthProvider>{children}</AuthProvider>
    </ChakraProvider>
  )
}
