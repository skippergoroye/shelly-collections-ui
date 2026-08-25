'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  PublicApiProduct,
  useGetProductCategoriesQuery,
  useGetProductsQuery,
} from '@/redux/features/cart/cartApi'
import RouteLoadingScreen from '@/components/shared/RouteLoadingScreen'

const SECTION_LIMIT = 12
const NOTCH = '[clip-path:polygon(0_0,calc(100%-56px)_0,100%_56px,100%_100%,0_100%)]'

function EditorialGallery({ category, products }: { category: string; products: PublicApiProduct[] }) {
  return (
    <section className="px-6 w-full">
      <div className="mx-auto max-w-350">
        {/* Section header */}
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-(--on-surface) tracking-tight">
            {category}
          </h2>
          <Link
            href={`/products?category=${encodeURIComponent(category)}`}
            className="flex items-center gap-1 text-sm font-semibold text-primary hover:opacity-80 transition-opacity shrink-0"
          >
            See All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {products.length === 0 ? (
          <p className="text-sm text-(--on-surface-variant) py-8 text-center border border-dashed border-(--outline-variant) rounded-lg">
            No products in this collection yet.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product) => {
                const image = product.images[0]
                const isOutOfStock = product.stock <= 0

                return (
                  <div key={product._id} className="relative">
                    <Link
                      href={`/products/${product._id}`}
                      className="group relative block w-full aspect-3/4 overflow-hidden rounded-[10px] bg-primary"
                    >
                      <div className={`absolute inset-0 bg-white ${NOTCH}`} />

                      {image ? (
                        <img
                          src={image}
                          alt={product.name}
                          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${NOTCH}`}
                        />
                      ) : (
                        <div className={`absolute inset-0 flex items-center justify-center bg-gray-100 ${NOTCH}`}>
                          <span className="text-gray-400 text-xs">No image</span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-black/0 group-hover:from-black/85 transition-colors" />

                      {isOutOfStock && (
                        <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-widest text-white/90">
                          Out of Stock
                        </span>
                      )}

                      <span className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                      </span>

                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <span className="block w-8 h-px bg-gold-400 mb-2" />
                        <p className="font-serif font-bold text-lg leading-tight truncate">
                          {product.name}
                        </p>
                        <p className="text-xs font-medium text-white/70 mt-1">
                          ₦{product.price.toLocaleString()}
                        </p>
                      </div>
                    </Link>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-center mt-8">
              <Link
                href={`/products?category=${encodeURIComponent(category)}`}
                className="px-6 py-2.5 rounded-full border border-(--outline-variant) text-xs font-bold uppercase tracking-widest text-(--on-surface) hover:bg-primary hover:text-(--on-primary) hover:border-primary transition-colors"
              >
                Next
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default function CategorySection() {
  const { data: categories = [] } = useGetProductCategoriesQuery()
  const { data: rawProducts = [], isLoading } = useGetProductsQuery(undefined)

  if (isLoading) return <RouteLoadingScreen />

  return (
    <div className="w-full bg-background px-6 py-12 flex flex-col gap-16">
      {categories.map((category) => {
        const products = rawProducts.filter((p) => p.category === category).slice(0, SECTION_LIMIT)
        return <EditorialGallery key={category} category={category} products={products} />
      })}
    </div>
  )
}
