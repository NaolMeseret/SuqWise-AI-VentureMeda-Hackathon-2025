"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function OwnerEditProductPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params?.id
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [product, setProduct] = useState<any | null>(null)
  const [form, setForm] = useState<any>({})

  useEffect(() => {
    const token = localStorage.getItem("suqwise_token")
    if (!token || !productId) {
      router.push("/owner/dashboard")
      return
    }
    fetch(`/api/products/${productId}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => {
        if (data?.product) {
          setProduct(data.product)
          setForm({
            name: data.product.name || "",
            price: data.product.price || "",
            description: data.product.description || "",
            image: data.product.image || "",
            category: data.product.category || "",
            stock: data.product.stock || 0,
            inStock: data.product.inStock ?? true,
            deliveryDays: data.product.deliveryDays || 3,
            specs: data.product.specs || {},
            about: data.product.about || "",
          })
        }
      })
      .finally(() => setLoading(false))
  }, [productId, router])

  function handleChange(e: any) {
    const { name, value, type, checked } = e.target
    setForm((prev: any) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const token = localStorage.getItem("suqwise_token")
    if (!token || !productId) return alert("Missing token or product ID")
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          name: form.name,
          price: Number(form.price),
          description: form.description,
          image: form.image,
          category: form.category,
          stock: Number(form.stock),
          inStock: form.inStock,
          deliveryDays: Number(form.deliveryDays),
          specs: form.specs,
          about: form.about,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "Update failed")
      alert("Product updated!")
      router.push("/owner/dashboard")
    } catch (err: any) {
      alert(err?.message || "Update error")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-6">Loading...</div>
  if (!product) return <div className="p-6">Product not found or you do not have access.</div>

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
      <form onSubmit={handleSave} className="grid gap-3">
        <Input name="name" placeholder="Title" value={form.name} onChange={handleChange} />
        <Input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
        <Input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <Input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
        <Input name="description" placeholder="Short description" value={form.description} onChange={handleChange} />
        <Input name="about" placeholder="About (for AI analysis)" value={form.about} onChange={handleChange} />
        <h3 className="text-sm font-medium">Specifications</h3>
        <Input name="display" placeholder="Display" value={form.specs?.display || ""} onChange={e => setForm((prev: any) => ({ ...prev, specs: { ...prev.specs, display: e.target.value } }))} />
        <Input name="processor" placeholder="Processor" value={form.specs?.processor || ""} onChange={e => setForm((prev: any) => ({ ...prev, specs: { ...prev.specs, processor: e.target.value } }))} />
        <Input name="camera" placeholder="Camera" value={form.specs?.camera || ""} onChange={e => setForm((prev: any) => ({ ...prev, specs: { ...prev.specs, camera: e.target.value } }))} />
        <Input name="battery" placeholder="Battery" value={form.specs?.battery || ""} onChange={e => setForm((prev: any) => ({ ...prev, specs: { ...prev.specs, battery: e.target.value } }))} />
        <Input name="ram" placeholder="RAM" value={form.specs?.ram || ""} onChange={e => setForm((prev: any) => ({ ...prev, specs: { ...prev.specs, ram: e.target.value } }))} />
        <Input name="storage" placeholder="Storage" value={form.specs?.storage || ""} onChange={e => setForm((prev: any) => ({ ...prev, specs: { ...prev.specs, storage: e.target.value } }))} />
        <div className="flex gap-2">
          <Input name="stock" placeholder="Stock (quantity)" value={form.stock} onChange={handleChange} />
          <label className="flex items-center gap-2">
            <input name="inStock" type="checkbox" checked={form.inStock} onChange={handleChange} /> In stock
          </label>
        </div>
        <div className="flex gap-2">
          <Input name="deliveryDays" type="number" placeholder="Delivery days" value={form.deliveryDays} onChange={handleChange} />
        </div>
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
      </form>
    </main>
  )
}
