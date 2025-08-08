"use client"

import { Center, Spinner, Text, VStack, Button } from "@chakra-ui/react"
import { useAuth } from "./auth-provider"
import Link from "next/link"

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <Center py={20}>
        <Spinner />
      </Center>
    )
  }
  if (!user) {
    return (
      <Center py={20}>
        <VStack spacing={4}>
          <Text>You must be signed in to view this page.</Text>
          <Button colorScheme="brand" as={Link} href="/auth">
            Go to Sign in
          </Button>
        </VStack>
      </Center>
    )
  }
  return <>{children}</>
}

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { loading, user, isAdmin } = useAuth()
  if (loading) {
    return (
      <Center py={20}>
        <Spinner />
      </Center>
    )
  }
  if (!user) {
    return (
      <Center py={20}>
        <VStack spacing={4}>
          <Text>You must be signed in to view this page.</Text>
          <Button colorScheme="brand" as={Link} href="/auth">
            Go to Sign in
          </Button>
        </VStack>
      </Center>
    )
  }
  if (!isAdmin) {
    return (
      <Center py={20}>
        <VStack spacing={2}>
          <Text>This page is restricted to administrators.</Text>
          <Button as={Link} href="/" colorScheme="brand" variant="outline">
            Return Home
          </Button>
        </VStack>
      </Center>
    )
  }
  return <>{children}</>
}
