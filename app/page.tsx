"use client"

import { SimpleGrid, Box, Center, Spinner, Text, VStack, Button } from "@chakra-ui/react"
import ProductCard from "@/components/product-card"
import { useEffect, useRef } from "react"
import { useInfiniteProducts } from "@/hooks/use-infinite-products"

export default function HomePage() {
  const { items, load, loading, hasMore, error } = useInfiniteProducts({ onlyAvailable: true })
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && hasMore && !loading) {
          load()
        }
      },
      { rootMargin: "200px" }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
    }
  }, [hasMore, loading, load])

  return (
    <Box as="section" maxW="1200px" mx="auto" px={4} py={6}>
      <VStack align="stretch" spacing={6}>
        <VStack spacing={1} align="start">
          <Text fontSize="3xl" fontWeight="bold">
            Our Cakes
          </Text>
          <Text color="gray.600">Freshly baked delights for every occasion.</Text>
        </VStack>

        {error && (
          <Center>
            <VStack>
              <Text color="red.500">Failed to load products</Text>
              <Button onClick={load} size="sm" variant="outline" colorScheme="brand">
                Retry
              </Button>
            </VStack>
          </Center>
        )}

        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={5}>
          {items.map((p) => (
            <ProductCard key={p.id} product={p as any} />
          ))}
        </SimpleGrid>

        <div ref={sentinelRef} />

        {loading && (
          <Center py={8}>
            <Spinner />
          </Center>
        )}
        {!hasMore && !loading && (
          <Center py={6}>
            <Text color="gray.500">You have reached the end.</Text>
          </Center>
        )}
      </VStack>
    </Box>
  )
}
