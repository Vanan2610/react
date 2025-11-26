import ProductCard from "@/src/components/product/ProductCard"
import { products } from "@/src/data/products"
import { categories } from "@/src/data/categories"

export default function Products() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
        {categories.map((c) => (
          <span key={c.id} className="px-3 py-1 border rounded whitespace-nowrap">
            {c.name}
          </span>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  )
}