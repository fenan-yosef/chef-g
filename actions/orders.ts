"use server"

import { sql } from "@/lib/db"
import type { Order, OrderItem } from "@/lib/types"
import { getCurrentUser } from "./auth"

export async function createOrder(userId: string, products: OrderItem[]) {
  if (!userId || !products || products.length === 0) {
    throw new Error("User ID and products are required to create an order.")
  }

  // Insert into orders table
  const [newOrder] = await sql`
    INSERT INTO orders (user_id, order_status, created_at)
    VALUES (${userId}, 'Pending', NOW())
    RETURNING id
  `

  // Insert into order_items table
  const orderItemsData = products.map((item) => ({
    order_id: newOrder.id,
    product_id: item.id,
    product_name: item.name,
    product_price: item.price,
    quantity: item.quantity,
    selected_size: item.selectedSize || null,
  }))

  for (const item of orderItemsData) {
    await sql`
      INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity, selected_size)
      VALUES (
        ${item.order_id},
        ${item.product_id},
        ${item.product_name},
        ${item.product_price},
        ${item.quantity},
        ${item.selected_size}
      )
    `
  }
}

export async function getOrdersByUserId(userId: string): Promise<Order[]> {
  const orders = await sql`
    SELECT
      o.id,
      o.user_id,
      o.order_status,
      o.created_at,
      json_agg(json_build_object(
        'id', oi.product_id,
        'name', oi.product_name,
        'price', oi.product_price,
        'quantity', oi.quantity,
        'selectedSize', oi.selected_size
      )) AS products
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    WHERE o.user_id = ${userId}
    GROUP BY o.id, o.user_id, o.order_status, o.created_at
    ORDER BY o.created_at DESC
  `
  return orders.map((o) => ({
    id: o.id,
    userId: o.user_id,
    orderStatus: o.order_status,
    createdAt: o.created_at,
    products: o.products || [],
  })) as Order[]
}

export async function getAllOrders(): Promise<Order[]> {
  const user = await getCurrentUser()
  if (user?.role !== "admin") {
    throw new Error("Unauthorized: Only admins can view all orders.")
  }

  const orders = await sql`
    SELECT
      o.id,
      o.user_id,
      o.order_status,
      o.created_at,
      json_agg(json_build_object(
        'id', oi.product_id,
        'name', oi.product_name,
        'price', oi.product_price,
        'quantity', oi.quantity,
        'selectedSize', oi.selected_size
      )) AS products
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    GROUP BY o.id, o.user_id, o.order_status, o.created_at
    ORDER BY o.created_at DESC
  `
  return orders.map((o) => ({
    id: o.id,
    userId: o.user_id,
    orderStatus: o.order_status,
    createdAt: o.created_at,
    products: o.products || [],
  })) as Order[]
}

export async function updateOrderStatus(orderId: string, status: Order["orderStatus"]) {
  const user = await getCurrentUser()
  if (user?.role !== "admin") {
    throw new Error("Unauthorized: Only admins can update order status.")
  }
  await sql`UPDATE orders SET order_status = ${status} WHERE id = ${orderId}`
}
