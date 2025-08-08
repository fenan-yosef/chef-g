"use client"

import { useEffect, useState } from "react"
import { RequireAuth } from "@/components/protected"
import { useAuth } from "@/components/auth-provider"
import { getOrdersByUserId } from "@/actions/orders"
import type { Order } from "@/lib/types"
import { Box, Heading, Table, Thead, Tbody, Tr, Th, Td, Badge, VStack, Text, Center, Spinner } from "@chakra-ui/react"

export default function AccountPage() {
  return (
    <RequireAuth>
      <AccountContent />
    </RequireAuth>
  )
}

function AccountContent() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const run = async () => {
      if (!user?.id) return // Check user.id instead of user.uid
      setLoading(true)
      const fetchedOrders = await getOrdersByUserId(user.id)
      setOrders(fetchedOrders)
      setLoading(false)
    }
    run()
  }, [user])

  if (loading) {
    return (
      <Center py={20}>
        <Spinner />
      </Center>
    )
  }

  return (
    <Box maxW="1000px" mx="auto" px={4} py={6}>
      <VStack align="start" spacing={4}>
        <Heading size="lg">My Orders</Heading>
        {orders.length === 0 ? (
          <Text color="gray.600">No orders yet.</Text>
        ) : (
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
                      <Badge colorScheme={o.orderStatus === "Delivered" ? "green" : o.orderStatus === "In Progress" ? "orange" : "gray"}>
                        {o.orderStatus}
                      </Badge>
                    </Td>
                  </Tr>
                )
              })}
            </Tbody>
          </Table>
        )}
      </VStack>
    </Box>
  )
}
