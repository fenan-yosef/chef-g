"use client"

import { useState } from "react"
import { Button, FormControl, FormLabel, Select, NumberInput, NumberInputField, NumberInputStepper, NumberIncrementStepper, NumberDecrementStepper, VStack, useToast } from "@chakra-ui/react"
import { useAuth } from "./auth-provider"
import { createOrder } from "@/actions/orders"
import type { Product } from "@/lib/types"

export default function OrderForm({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState<number>(1)
  const [size, setSize] = useState<string>(product.size || "Medium")
  const toast = useToast()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const placeOrder = async () => {
    if (!user) {
      toast({ status: "warning", title: "Sign in required", description: "Please sign in to place an order." })
      return
    }
    try {
      setLoading(true)
      await createOrder(user.id, [
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity,
          selectedSize: size,
        },
      ])
      toast({ status: "success", title: "Order placed", description: "Your order has been created." })
    } catch (e: any) {
      toast({ status: "error", title: "Failed to place order", description: e?.message ?? "Please try again." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <VStack align="stretch" spacing={4}>
      <FormControl>
        <FormLabel>Size</FormLabel>
        <Select value={size} onChange={(e) => setSize(e.target.value)}>
          {["Small", "Medium", "Large"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </FormControl>
      <FormControl>
        <FormLabel>Quantity</FormLabel>
        <NumberInput min={1} value={quantity} onChange={(_, v) => setQuantity(Number.isNaN(v) ? 1 : v)}>
          <NumberInputField />
          <NumberInputStepper>
            <NumberIncrementStepper />
            <NumberDecrementStepper />
          </NumberInputStepper>
        </NumberInput>
      </FormControl>
      <Button colorScheme="brand" onClick={placeOrder} isLoading={loading}>
        Place Order
      </Button>
    </VStack>
  )
}
