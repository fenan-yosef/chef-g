"use client"

import { useEffect, useMemo, useState } from "react"
import { RequireAdmin } from "@/components/protected"
import {
  Box,
  Heading,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
  Card,
  CardBody,
  Text,
  HStack,
  IconButton,
  useToast,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Select,
  VStack,
  Divider,
  Input,
} from "@chakra-ui/react"
import { getProducts, deleteProduct } from "@/actions/products" // getProducts for admin list
import { getAllOrders, updateOrderStatus } from "@/actions/orders"
import type { Product, Order } from "@/lib/types"
import ProductForm from "@/components/admin/product-form"
import ProductCard from "@/components/product-card"
import { Trash2, Pencil } from 'lucide-react'

function ProductsAdmin() {
  const [products, setProducts] = useState<Product[]>([])
  const [selected, setSelected] = useState<Product | null>(null)
  const toast = useToast()

  const load = async () => {
    const fetchedProducts = await getProducts(1000, 0) // Fetch all for admin view
    setProducts(fetchedProducts)
  }

  useEffect(() => {
    load()
  }, [])

  const onDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return
    try {
      await deleteProduct(id)
      toast({ status: "success", title: "Deleted" })
      await load()
    } catch (e: any) {
      toast({ status: "error", title: "Failed to delete", description: e?.message ?? "Please try again" })
    }
  }

  return (
    <VStack align="stretch" spacing={6}>
      <Card>
        <CardBody>
          <Heading size="md" mb={4}>
            {selected ? "Edit Product" : "Add Product"}
          </Heading>
          <ProductForm
            initial={selected}
            onSaved={async () => {
              setSelected(null)
              await load()
            }}
          />
        </CardBody>
      </Card>
      <Divider />
      <Heading size="md">All Products</Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
        {products.map((p) => (
          <Card key={p.id} overflow="hidden" border="1px solid" borderColor="gray.200">
            <ProductCard product={p} />
            <HStack px={4} pb={4} justify="flex-end" spacing={2}>
              <IconButton aria-label="Edit" icon={<Pencil size={16} />} size="sm" onClick={() => setSelected(p)} />
              <IconButton aria-label="Delete" icon={<Trash2 size={16} />} size="sm" colorScheme="red" onClick={() => onDelete(p.id)} />
            </HStack>
          </Card>
        ))}
      </SimpleGrid>
    </VStack>
  )
}

function OrdersAdmin() {
  const [orders, setOrders] = useState<Order[]>([])
  const toast = useToast()

  const load = async () => {
    try {
      const fetchedOrders = await getAllOrders()
      setOrders(fetchedOrders)
    } catch (e: any) {
      toast({ status: "error", title: "Failed to load orders", description: e?.message ?? "Please try again" })
    }
  }

  useEffect(() => {
    load()
  }, [])

  const updateStatus = async (id: string, status: Order["orderStatus"]) => {
    try {
      await updateOrderStatus(id, status)
      toast({ status: "success", title: "Status updated" })
      await load()
    } catch (e: any) {
      toast({ status: "error", title: "Failed to update status", description: e?.message ?? "Please try again" })
    }
  }

  return (
    <VStack align="stretch" spacing={4}>
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Order</Th>
            <Th>Items</Th>
            <Th isNumeric>Total</Th>
            <Th>Status</Th>
          </Tr>
        </Thead>
        <Tbody>
          {orders.map((o, idx) => {
            const total = (o.products ?? []).reduce((sum, it) => sum + it.price * it.quantity, 0)
            return (
              <Tr key={o.id}>
                <Td>#{idx + 1}</Td>
                <Td>{o.products?.map((it) => `${it.name} x${it.quantity}`).join(", ")}</Td>
                <Td isNumeric>${total.toFixed(2)}</Td>
                <Td>
                  <Select size="sm" value={o.orderStatus} onChange={(e) => updateStatus(o.id, e.target.value as Order["orderStatus"])}>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Delivered">Delivered</option>
                  </Select>
                </Td>
              </Tr>
            )
          })}
        </Tbody>
      </Table>
    </VStack>
  )
}

function UsersAdmin() {
  // Basic read-only note to configure roles in Firestore
  return (
    <VStack align="start" spacing={3}>
      <Heading size="sm">User Management (basic)</Heading>
      <Text color="gray.600">
        To grant admin access, manually update the `role` column to 'admin' for a user in your PostgreSQL `users` table.
        For example: `UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';`
      </Text>
    </VStack>
  )
}

export default function AdminPage() {
  return (
    <RequireAdmin>
      <Box maxW="1200px" mx="auto" px={4} py={6}>
        <Heading size="lg" mb={4}>
          Admin Dashboard
        </Heading>
        <Tabs>
          <TabList>
            <Tab>Products</Tab>
            <Tab>Orders</Tab>
            <Tab>Users</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <ProductsAdmin />
            </TabPanel>
            <TabPanel>
              <OrdersAdmin />
            </TabPanel>
            <TabPanel>
              <UsersAdmin />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </RequireAdmin>
  )
}
