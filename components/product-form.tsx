"use client"

import { useEffect, useState } from "react"
import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Switch,
  Textarea,
  VStack,
  HStack,
  useToast,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react"
import { addDoc, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import type { Product } from "@/lib/types"

type Props = {
  initial?: Product | null
  onSaved?: () => void
}

export default function ProductForm({ initial, onSaved }: Props) {
  const [name, setName] = useState(initial?.name ?? "")
  const [description, setDescription] = useState(initial?.description ?? "")
  const [price, setPrice] = useState<number>(initial?.price ?? 0)
  const [category, setCategory] = useState(initial?.category ?? "")
  const [photos, setPhotos] = useState((initial?.photos ?? []).join(","))
  const [videos, setVideos] = useState((initial?.videos ?? []).join(","))
  const [design, setDesign] = useState(initial?.design ?? "")
  const [flavor, setFlavor] = useState(initial?.flavor ?? "")
  const [occasion, setOccasion] = useState(initial?.occasion ?? "")
  const [size, setSize] = useState(initial?.size ?? "")
  const [isAvailable, setIsAvailable] = useState<boolean>(initial?.is_available ?? true)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  useEffect(() => {
    if (initial) {
      setName(initial.name ?? "")
      setDescription(initial.description ?? "")
      setPrice(initial.price ?? 0)
      setCategory(initial.category ?? "")
      setPhotos((initial.photos ?? []).join(","))
      setVideos((initial.videos ?? []).join(","))
      setDesign(initial.design ?? "")
      setFlavor(initial.flavor ?? "")
      setOccasion(initial.occasion ?? "")
      setSize(initial.size ?? "")
      setIsAvailable(initial.is_available ?? true)
    }
  }, [initial])

  const save = async () => {
    setLoading(true)
    try {
      const payload = {
        name,
        description,
        price: Number(price),
        category,
        photos: photos
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        videos: videos
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        design,
        flavor,
        occasion,
        size,
        is_available: Boolean(isAvailable),
        updated_at: serverTimestamp(),
      }

      if (initial?.id) {
        await updateDoc(doc(db, "products", initial.id), payload as any)
      } else {
        await addDoc(collection(db, "products"), {
          ...payload,
          created_at: serverTimestamp(),
        } as any)
      }
      toast({ status: "success", title: "Product saved" })
      onSaved?.()
    } catch (e: any) {
      toast({ status: "error", title: "Failed to save", description: e?.message ?? "Please try again" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <VStack align="stretch" spacing={4}>
      <HStack spacing={4}>
        <FormControl isRequired>
          <FormLabel>Name</FormLabel>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Chocolate Truffle Cake" />
        </FormControl>
        <FormControl isRequired maxW="200px">
          <FormLabel>Price</FormLabel>
          <NumberInput min={0} value={price} onChange={(_, v) => setPrice(Number.isNaN(v) ? 0 : v)}>
            <NumberInputField />
          </NumberInput>
        </FormControl>
      </HStack>
      <FormControl>
        <FormLabel>Description</FormLabel>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
      </FormControl>
      <HStack>
        <FormControl>
          <FormLabel>Category</FormLabel>
          <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Cakes" />
        </FormControl>
        <FormControl>
          <FormLabel>Flavor</FormLabel>
          <Input value={flavor} onChange={(e) => setFlavor(e.target.value)} placeholder="Chocolate" />
        </FormControl>
      </HStack>
      <HStack>
        <FormControl>
          <FormLabel>Occasion</FormLabel>
          <Input value={occasion} onChange={(e) => setOccasion(e.target.value)} placeholder="Birthday" />
        </FormControl>
        <FormControl>
          <FormLabel>Size</FormLabel>
          <Input value={size} onChange={(e) => setSize(e.target.value)} placeholder="1kg" />
        </FormControl>
      </HStack>
      <FormControl>
        <FormLabel>Photo URLs (comma-separated)</FormLabel>
        <Textarea value={photos} onChange={(e) => setPhotos(e.target.value)} placeholder="https://..." rows={2} />
      </FormControl>
      <FormControl>
        <FormLabel>Video URLs (comma-separated)</FormLabel>
        <Textarea value={videos} onChange={(e) => setVideos(e.target.value)} placeholder="https://..." rows={2} />
      </FormControl>
      <FormControl display="flex" alignItems="center">
        <FormLabel mb="0">Available</FormLabel>
        <Switch isChecked={isAvailable} onChange={(e) => setIsAvailable(e.target.checked)} />
      </FormControl>
      <Button colorScheme="brand" onClick={save} isLoading={loading}>
        {initial?.id ? "Update Product" : "Create Product"}
      </Button>
    </VStack>
  )
}
