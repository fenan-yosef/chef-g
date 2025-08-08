"use client"

import { Card, CardBody, Image, Heading, Text, Stack, HStack, Badge, Button } from "@chakra-ui/react"
import Link from "next/link"
import type { Product } from "@/lib/types"

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card as="article" shadow="sm" border="1px solid" borderColor="gray.200" _hover={{ shadow: "md" }}>
      <Image
        src={(product.photos && product.photos[0]) || "/placeholder.png?height=400&width=600&query=cake%20product%20photo"}
        alt={product.name}
        objectFit="cover"
        width="100%"
        height="220px"
      />
      <CardBody>
        <Stack spacing={2}>
          <Heading size="md" noOfLines={1}>
            {product.name}
          </Heading>
          <HStack spacing={2} wrap="wrap">
            {product.flavor && <Badge>{product.flavor}</Badge>}
            {product.occasion && <Badge variant="subtle">{product.occasion}</Badge>}
            {product.size && <Badge variant="outline">{product.size}</Badge>}
          </HStack>
          <Text color="gray.600" noOfLines={2}>
            {product.description}
          </Text>
          <HStack justify="space-between" pt={2}>
            <Text fontWeight="bold">${Number(product.price ?? 0).toFixed(2)}</Text>
            <Button as={Link} href={`/product/${product.id}`} colorScheme="brand" size="sm">
              View
            </Button>
          </HStack>
        </Stack>
      </CardBody>
    </Card>
  )
}
