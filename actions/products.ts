"use server"

import { sql } from "@/lib/db"
import type { Product } from "@/lib/types"
import { getCurrentUser } from "./auth"

export async function getProducts(
  limitNum: number,
  offset: number,
  filters?: { onlyAvailable?: boolean }
): Promise<Product[]> {
  let query = sql`SELECT * FROM products`
  const conditions = []

  if (filters?.onlyAvailable) {
    conditions.push(sql`is_available = TRUE`)
  }

  if (conditions.length > 0) {
    query = sql`${query} WHERE ${sql.join(conditions, sql` AND `)}`
  }

  query = sql`${query} ORDER BY created_at DESC LIMIT ${limitNum} OFFSET ${offset}`

  const products = await query
  return products.map((p) => ({
    ...p,
    photos: p.photos || [], // Ensure photos is an array
    videos: p.videos || [], // Ensure videos is an array
    is_available: p.is_available,
    price: parseFloat(p.price), // Convert from numeric to number
  })) as Product[]
}

export async function getProductById(id: string): Promise<Product | null> {
  const [product] = await sql`SELECT * FROM products WHERE id = ${id}`
  if (!product) return null
  return {
    ...product,
    photos: product.photos || [],
    videos: product.videos || [],
    is_available: product.is_available,
    price: parseFloat(product.price),
  } as Product
}

export async function createProduct(productData: Omit<Product, "id" | "created_at" | "updated_at">) {
  const user = await getCurrentUser()
  if (user?.role !== "admin") {
    throw new Error("Unauthorized: Only admins can create products.")
  }

  const { name, description, price, category, photos, videos, design, flavor, occasion, size, is_available } = productData

  await sql`
    INSERT INTO products (name, description, price, category, photos, videos, design, flavor, occasion, size, is_available, created_at, updated_at)
    VALUES (
      ${name},
      ${description},
      ${price},
      ${category},
      ${sql.array(photos)},
      ${sql.array(videos || [])},
      ${design},
      ${flavor},
      ${occasion},
      ${size},
      ${is_available},
      NOW(),
      NOW()
    )
  `
}

export async function updateProduct(id: string, productData: Partial<Omit<Product, "id" | "created_at">>) {
  const user = await getCurrentUser()
  if (user?.role !== "admin") {
    throw new Error("Unauthorized: Only admins can update products.")
  }

  const { name, description, price, category, photos, videos, design, flavor, occasion, size, is_available } = productData

  await sql`
    UPDATE products
    SET
      name = COALESCE(${name}, name),
      description = COALESCE(${description}, description),
      price = COALESCE(${price}, price),
      category = COALESCE(${category}, category),
      photos = COALESCE(${sql.array(photos || [])}, photos),
      videos = COALESCE(${sql.array(videos || [])}, videos),
      design = COALESCE(${design}, design),
      flavor = COALESCE(${flavor}, flavor),
      occasion = COALESCE(${occasion}, occasion),
      size = COALESCE(${size}, size),
      is_available = COALESCE(${is_available}, is_available),
      updated_at = NOW()
    WHERE id = ${id}
  `
}

export async function deleteProduct(id: string) {
  const user = await getCurrentUser()
  if (user?.role !== "admin") {
    throw new Error("Unauthorized: Only admins can delete products.")
  }
  await sql`DELETE FROM products WHERE id = ${id}`
}
