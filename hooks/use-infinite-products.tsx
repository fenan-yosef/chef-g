"use client"

import { useEffect, useMemo, useState } from "react"
import { getProducts } from "@/actions/products"
import type { Product } from "@/lib/types"

const PAGE_SIZE = 12

export function useInfiniteProducts(filters?: { onlyAvailable?: boolean }) {
  const [items, setItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const baseQuery = useMemo(() => {
    const clauses = []
    if (filters?.onlyAvailable) {
      clauses.push({ is_available: true })
    }
    return { clauses, orderBy: "created_at", order: "desc", limit: PAGE_SIZE }
  }, [filters])

  const load = async () => {
    if (loading || !hasMore) return
    setLoading(true)
    setError(null)
    try {
      const newItems = await getProducts(PAGE_SIZE, items.length, filters)
      setItems((prev) => [...prev, ...newItems])
      if (newItems.length < PAGE_SIZE) {
        setHasMore(false)
      }
    } catch (e: any) {
      setError(e?.message ?? "Failed to load")
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setItems([])
    setHasMore(true)
  }

  return { items, load, loading, hasMore, error, reset }
}
