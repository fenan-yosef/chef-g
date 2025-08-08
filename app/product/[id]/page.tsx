"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getProductById } from "@/actions/products"
import type { Product } from "@/lib/types"
import {
  Box,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Grid,
  GridItem,
  Heading,
  HStack,
  Image,
  Text,
  VStack,
  Badge,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
  Center,
  Spinner,
} from "@chakra-ui/react"
import OrderForm from "@/components/order-form"

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const run = async () => {
      if (!params?.id) return
      setLoading(true)
      const fetchedProduct = await getProductById(params.id)
      setProduct(fetchedProduct)
      setLoading(false)
    }
    run()
  }, [params?.id])

  if (loading) {
    return (
      <Center py={20}>
        <Spinner />
      </Center>
    )
  }
  if (!product) {
    return (
      <Center py={20}>
        <Text>Product not found.</Text>
      </Center>
    )
  }

  return (
    <Box maxW="1200px" mx="auto" px={4} py={6}>
      <Breadcrumb mb={4}>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage>
          <BreadcrumbLink href="#">{product.name}</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>

      <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={8} alignItems="start">
        <GridItem>
          <Image
            src={(product.photos && product.photos[0]) || "/placeholder.png?height=600&width=800&query=cake%20closeup"}
            alt={product.name}
            borderRadius="md"
            objectFit="cover"
            width="100%"
            height={{ base: "260px", md: "420px" }}
          />
          {product.photos && product.photos.length > 1 && (
            <SimpleGrid columns={{ base: 4, md: 6 }} spacing={2} mt={3}>
              {product.photos.slice(1).map((url, i) => (
                <Image key={i} src={url || "/placeholder.png"} alt={`${product.name} ${i + 2}`} objectFit="cover" height="70px" width="100%" borderRadius="md" />
              ))}
            </SimpleGrid>
          )}
        </GridItem>

        <GridItem>
          <VStack align="start" spacing={4}>
            <Heading size="lg">{product.name}</Heading>
            <HStack spacing={2}>
              {product.design && <Badge>{product.design}</Badge>}
              {product.flavor && <Badge variant="subtle">{product.flavor}</Badge>}
              {product.occasion && <Badge variant="outline">{product.occasion}</Badge>}
            </HStack>
            <Text fontSize="2xl" fontWeight="bold">
              ${Number(product.price ?? 0).toFixed(2)}
            </Text>
            <Text color="gray.700">{product.description}</Text>

            <Tabs w="full" mt={2}>
              <TabList>
                <Tab>Order</Tab>
                <Tab>Details</Tab>
              </TabList>
              <TabPanels>
                <TabPanel>
                  <OrderForm product={product} />
                </TabPanel>
                <TabPanel>
                  <VStack align="start" spacing={2}>
                    <Text>
                      <strong>Category:</strong> {product.category || "—"}
                    </Text>
                    <Text>
                      <strong>Design:</strong> {product.design || "—"}
                    </Text>
                    <Text>
                      <strong>Flavor:</strong> {product.flavor || "—"}
                    </Text>
                    <Text>
                      <strong>Occasion:</strong> {product.occasion || "—"}
                    </Text>
                    <Text>
                      <strong>Size:</strong> {product.size || "—"}
                    </Text>
                  </VStack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </VStack>
        </GridItem>
      </Grid>
    </Box>
  )
}
