import { useState, KeyboardEvent } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Package, Plus, X, Tag, Loader2, ChevronRight, ChevronDown,
  Hash, Layers, FolderOpen, ArrowLeft, FileText, Calendar,
} from "lucide-react"
import { useAuthStore } from "@/store/auth.store"
import { useCompanyProducts } from "@/hooks/seller/useCompanyProducts"
import { useCreateProduct } from "@/hooks/seller/useCreateProduct"
import { useProductDetails } from "@/hooks/seller/useProductDetails"
import { productSchema, type ProductFormValues } from "@/lib/schemas/product.schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Product } from "@/lib/api/product.api"

// ── Helpers ─────────────────────────────────────────────────────────────────────
const inputCls =
  "rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-[#e6202f]/20 focus-visible:border-[#e6202f]/40"

function Field({
  id, label, error, full, children,
}: {
  id: string; label: string; error?: string; full?: boolean; children: React.ReactNode
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <Label htmlFor={id} className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-[#e6202f]">{error}</p>}
    </div>
  )
}

// ── Product card (list view) ──────────────────────────────────────────────────
function ProductCard({
  product,
  onSelect,
}: {
  product: Product
  onSelect: (id: string) => void
}) {
  return (
    <button
      onClick={() => onSelect(product.id)}
      className="group flex w-full flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-100 hover:shadow-[0_4px_20px_rgba(230,32,47,0.07)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-50">
          <Package className="size-4 text-[#e6202f]" />
        </div>
        <ChevronRight className="mt-1 size-4 shrink-0 text-slate-300 transition group-hover:text-[#e6202f]" />
      </div>

      <div>
        <p className="font-bold text-slate-900">{product.productName}</p>
        {product.description && (
          <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{product.description}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 text-[10px]">
        {product.productCode && (
          <span className="flex items-center gap-1 rounded-md border border-slate-100 bg-slate-50 px-2 py-0.5 font-mono text-slate-500">
            <Hash className="size-2.5" />{product.productCode}
          </span>
        )}
        {product.productCategory && (
          <span className="flex items-center gap-1 rounded-md border border-slate-100 bg-slate-50 px-2 py-0.5 text-slate-500">
            <FolderOpen className="size-2.5" />{product.productCategory}
          </span>
        )}
        {product.productSubCategory && (
          <span className="flex items-center gap-1 rounded-md border border-slate-100 bg-slate-50 px-2 py-0.5 text-slate-500">
            <Layers className="size-2.5" />{product.productSubCategory}
          </span>
        )}
      </div>

      {product.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {product.tags.map((t) => (
            <span key={t} className="rounded-full border border-red-100 bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-[#e6202f]">
              {t}
            </span>
          ))}
        </div>
      )}
    </button>
  )
}

// ── Product detail view ───────────────────────────────────────────────────────
function ProductDetailView({
  productId,
  onBack,
}: {
  productId: string
  onBack: () => void
}) {
  const { data, isLoading, isError, error } = useProductDetails(productId)

  return (
    <div className="space-y-5">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-[#e6202f]"
      >
        <ArrowLeft className="size-4" /> Back to Products
      </button>

      {isLoading && (
        <div className="flex items-center gap-2 py-8 text-sm text-slate-400">
          <Loader2 className="size-4 animate-spin text-[#e6202f]" /> Loading product…
        </div>
      )}
      {isError && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-[#e6202f]">
          {(error as Error).message}
        </div>
      )}
      {data && (
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#e6202f] to-rose-400" />

          <div className="mb-5 flex items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e6202f] to-rose-400 shadow-md shadow-red-100">
              <Package className="size-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">{data.productName}</h3>
              {data.description && <p className="mt-1 text-sm text-slate-500">{data.description}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { icon: Hash, label: "Product Code", value: data.productCode },
              { icon: FolderOpen, label: "Category", value: data.productCategory },
              { icon: Layers, label: "Sub-Category", value: data.productSubCategory },
              { icon: Calendar, label: "Added", value: new Date(data.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) },
            ].map(({ icon: Icon, label, value }) =>
              value ? (
                <div key={label} className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                  <div className="flex items-center gap-1.5">
                    <Icon className="size-3.5 text-[#e6202f]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{label}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">{value}</p>
                </div>
              ) : null
            )}
          </div>

          {data.tags?.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center gap-1.5">
                <Tag className="size-3.5 text-[#e6202f]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tags</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {data.tags.map((t) => (
                  <span key={t} className="rounded-full border border-red-100 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-[#e6202f]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Add Product Form ──────────────────────────────────────────────────────────
function AddProductForm({
  companyId,
  onClose,
}: {
  companyId: string
  onClose: () => void
}) {
  const createProduct = useCreateProduct(companyId)
  const [tagInput, setTagInput] = useState("")

  const { register, handleSubmit, control, formState: { errors }, watch, setValue } =
    useForm<ProductFormValues>({
      resolver: zodResolver(productSchema),
      defaultValues: { productName: "", description: "", productCode: "", productCategory: "", productSubCategory: "", tags: [] },
    })

  const tags = watch("tags") ?? []

  const addTag = () => {
    const t = tagInput.trim()
    if (t && !tags.includes(t) && tags.length < 20) {
      setValue("tags", [...tags, t], { shouldValidate: true })
      setTagInput("")
    }
  }

  const removeTag = (tag: string) =>
    setValue("tags", tags.filter((t) => t !== tag), { shouldValidate: true })

  const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag() }
  }

  const onSubmit = (values: ProductFormValues) => {
    createProduct.mutate(values, { onSuccess: () => onClose() })
  }

  return (
    <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#e6202f] to-rose-400" />
          <h3 className="text-sm font-bold text-slate-800">New Product</h3>
        </div>
        <button onClick={onClose} className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
          <X className="size-4" />
        </button>
      </div>

      {createProduct.isError && (
        <div className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm text-[#e6202f]">
          {createProduct.error.message}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="productName" label="Product Name *" error={errors.productName?.message} full>
            <Input id="productName" placeholder="e.g. Dimension Analyzer" {...register("productName")} className={inputCls} />
          </Field>

          <Field id="description" label="Description" error={errors.description?.message} full>
            <textarea
              id="description"
              rows={2}
              placeholder="Brief product description…"
              {...register("description")}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#e6202f]/40 focus:ring-2 focus:ring-[#e6202f]/10"
            />
          </Field>

          <Field id="productCode" label="Product Code" error={errors.productCode?.message}>
            <Input id="productCode" placeholder="e.g. SKU-001" {...register("productCode")} className={inputCls} />
          </Field>

          <Field id="productCategory" label="Category" error={errors.productCategory?.message}>
            <Input id="productCategory" placeholder="e.g. tool" {...register("productCategory")} className={inputCls} />
          </Field>

          <Field id="productSubCategory" label="Sub-Category" error={errors.productSubCategory?.message}>
            <Input id="productSubCategory" placeholder="e.g. reading" {...register("productSubCategory")} className={inputCls} />
          </Field>

          {/* Tags */}
          <Controller
            control={control}
            name="tags"
            render={() => (
              <Field id="tag-input" label="Tags" error={errors.tags?.message}>
                {tags.length > 0 && (
                  <div className="mb-1.5 flex flex-wrap gap-1">
                    {tags.map((t) => (
                      <span key={t} className="flex items-center gap-1 rounded-full border border-red-100 bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-[#e6202f]">
                        {t}
                        <button type="button" onClick={() => removeTag(t)}><X className="size-2.5" /></button>
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    id="tag-input"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    placeholder='Type & press Enter'
                    className="h-9 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#e6202f]/40 focus:ring-2 focus:ring-[#e6202f]/10"
                  />
                  <button type="button" onClick={addTag} className="rounded-xl bg-red-50 px-3 text-xs font-bold text-[#e6202f] hover:bg-red-100">
                    Add
                  </button>
                </div>
              </Field>
            )}
          />
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-500 hover:bg-slate-50">
            Cancel
          </button>
          <Button
            type="submit"
            disabled={createProduct.isPending}
            className="h-9 rounded-xl bg-[#e6202f] px-5 text-sm font-bold text-white hover:bg-[#c91c29] disabled:opacity-70"
          >
            {createProduct.isPending
              ? <span className="flex items-center gap-2"><Loader2 className="size-3.5 animate-spin" /> Saving…</span>
              : "Save Product"}
          </Button>
        </div>
      </form>
    </div>
  )
}

// ── Main ProductsPage ─────────────────────────────────────────────────────────
export function ProductsPage() {
  const [showForm, setShowForm] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)

  const sellerCompanyId = useAuthStore((s) => s.sellerCompanyId)
  const user = useAuthStore((s) => s.user)
  // Fallback: read from user.employeeProfile if store field is absent (old session)
  const companyId = sellerCompanyId ?? user?.employeeProfile?.companyId ?? null

  const { data, isLoading, isError, error } = useCompanyProducts(companyId)

  // Detail view
  if (selectedProductId) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Package className="size-4 text-[#e6202f]" />
          <h2 className="text-lg font-bold text-slate-900">Products</h2>
        </div>
        <ProductDetailView
          productId={selectedProductId}
          onBack={() => setSelectedProductId(null)}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="size-4 text-[#e6202f]" />
          <h2 className="text-lg font-bold text-slate-900">Products</h2>
          {data?.products && (
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-[#e6202f]">
              {data.products.length}
            </span>
          )}
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 rounded-xl bg-[#e6202f] px-4 py-2 text-sm font-bold text-white shadow-sm shadow-red-100 transition-colors hover:bg-[#c91c29]"
          >
            <Plus className="size-4" /> Add Product
          </button>
        )}
      </div>

      {/* Add product form */}
      {showForm && companyId && (
        <AddProductForm companyId={companyId} onClose={() => setShowForm(false)} />
      )}

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-400">
          <Loader2 className="size-4 animate-spin text-[#e6202f]" /> Loading products…
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-sm text-[#e6202f]">
          {(error as Error).message}
        </div>
      )}

      {/* Empty */}
      {data?.products?.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-white py-16 shadow-sm">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-red-50">
            <Package className="size-7 text-[#e6202f]" />
          </div>
          <p className="font-bold text-slate-700">No products yet</p>
          <p className="text-sm text-slate-400">Click "Add Product" to list your first product.</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-1 flex items-center gap-1.5 rounded-xl bg-[#e6202f] px-4 py-2 text-sm font-bold text-white hover:bg-[#c91c29]"
          >
            <Plus className="size-4" /> Add Product
          </button>
        </div>
      )}

      {/* Product grid */}
      {data?.products && data.products.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProductId}
            />
          ))}
        </div>
      )}
    </div>
  )
}
