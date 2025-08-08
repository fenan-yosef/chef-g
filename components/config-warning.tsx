"use client"

import { Alert, AlertIcon, AlertTitle, AlertDescription, CloseButton } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { firebaseConfig } from "@/lib/firebase-config"

export default function ConfigWarning() {
  const [hidden, setHidden] = useState(false)
  const missing =
    !firebaseConfig.apiKey ||
    firebaseConfig.apiKey.includes("YOUR_") ||
    !firebaseConfig.authDomain ||
    !firebaseConfig.projectId

  if (hidden || !missing) return null
  return (
    <Alert status="warning" borderRadius="md">
      <AlertIcon />
      <AlertTitle>Firebase config required</AlertTitle>
      <AlertDescription>
        Update lib/firebase-config.ts with your Firebase web app configuration to enable authentication and database.
      </AlertDescription>
      <CloseButton position="absolute" right="8px" top="8px" onClick={() => setHidden(true)} />
    </Alert>
  )
}
