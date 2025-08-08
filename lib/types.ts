export type Product = {
  id: string
  name: string
  description: string
  price: number
  category?: string
  photos: string[]
  videos?: string[]
  is_available: boolean
  created_at?: any
  updated_at?: any
  design?: string
  flavor?: string
  occasion?: string
  size?: string
}

export type OrderItem = {
  id: string
  name: string
  price: number
  quantity: number
  selectedSize?: string
}

export type Order = {
  id: string
  userId: string
  products: OrderItem[]
  orderStatus: "Pending" | "In Progress" | "Delivered"
  createdAt?: any
}

export type User = {
  id: string
  email: string
  displayName?: string | null
  role: "user" | "admin"
}
