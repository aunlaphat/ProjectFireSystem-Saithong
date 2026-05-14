"use client"

import useSWR from "swr"

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Failed to fetch")
  const data = await res.json()
  return data.data || []
}

// Hook to fetch data from Google Sheets
export function useSheetData<T>(sheet: string, options?: { all?: boolean }) {
  const url = `/api/data/${sheet}${options?.all ? "?all=true" : ""}`
  
  const { data, error, isLoading, mutate } = useSWR<T[]>(url, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000, // Cache for 1 minute
  })

  return {
    data: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

// Hook to fetch a single item by ID
export function useSheetItem<T>(sheet: string, id: string | null) {
  const { data, isLoading, isError, mutate } = useSheetData<T>(sheet)
  
  const item = id ? (data as Array<T & { id: string }>).find((item) => item.id === id) : null

  return {
    data: item,
    isLoading,
    isError,
    mutate,
  }
}

// Functions to modify data
export async function addSheetRow(sheet: string, data: Record<string, unknown>) {
  const res = await fetch(`/api/data/${sheet}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Failed to add row")
  return res.json()
}

export async function updateSheetRow(sheet: string, id: string, data: Record<string, unknown>) {
  const res = await fetch(`/api/data/${sheet}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  })
  if (!res.ok) throw new Error("Failed to update row")
  return res.json()
}

export async function deleteSheetRow(sheet: string, id: string) {
  const res = await fetch(`/api/data/${sheet}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  })
  if (!res.ok) throw new Error("Failed to delete row")
  return res.json()
}

// Upload image and return URL
export async function uploadImage(file: File, folder = "uploads") {
  const formData = new FormData()
  formData.append("file", file)
  formData.append("folder", folder)

  const res = await fetch("/api/upload-image", {
    method: "POST",
    body: formData,
  })

  if (!res.ok) throw new Error("Failed to upload image")
  const data = await res.json()
  return data.url as string
}

// Delete image
export async function deleteImage(url: string) {
  const res = await fetch("/api/upload-image", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  })

  if (!res.ok) throw new Error("Failed to delete image")
  return res.json()
}
