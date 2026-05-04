import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import type { Product } from '../types'
import { CollectionCard } from '../components/CollectionCard'
import { ProductCard } from '../components/ProductCard'
import { collectionCoverImage } from '../lib/collectionCover'
import { useAppStore } from '../store/useAppStore'

type SortKey = 'lastAdded' | 'nameAsc' | 'nameDesc' | 'priceAsc' | 'priceDesc'

export function ListPage() {
  const { segment } = useParams<{ segment: string }>()
  const productsById = useAppStore((s) => s.productsById)
  const pastPurchaseIds = useAppStore((s) => s.pastPurchaseIds)
  const recommendedIds = useAppStore((s) => s.recommendedIds)
  const savedProductIds = useAppStore((s) => s.savedProductIds)
  const userCollections = useAppStore((s) => s.userCollections)
  const premadeCollections = useAppStore((s) => s.premadeCollections)
  const openPDP = useAppStore((s) => s.openPDP)

  const [sort, setSort] = useState<SortKey>('lastAdded')
  const [colorFilter, setColorFilter] = useState<string>('all')

  const context = useMemo(() => {
    switch (segment) {
      case 'past-purchases':
        return {
          productIds: pastPurchaseIds,
          mode: 'products' as const,
        }
      case 'recommended':
        return {
          productIds: recommendedIds,
          mode: 'products' as const,
        }
      case 'your-products':
        return {
          productIds: savedProductIds,
          mode: 'products' as const,
        }
      case 'your-collections':
        return { mode: 'userCollections' as const }
      case 'premade-collections':
        return { mode: 'premadeCollections' as const }
      default:
        return { productIds: [] as string[], mode: 'products' as const }
    }
  }, [segment, pastPurchaseIds, recommendedIds, savedProductIds])

  let products: Product[] = []
  if (context.mode === 'products') {
    products = context.productIds
      .map((id) => productsById[id])
      .filter(Boolean) as Product[]
  }

  const colorOptions = useMemo(() => {
    const set = new Set<string>()
    products.forEach((p) => p.colors.forEach((c) => set.add(c)))
    return Array.from(set).sort()
  }, [products])

  const filteredByColor =
    colorFilter === 'all'
      ? products
      : products.filter((p) => p.colors.includes(colorFilter))

  const sortedProducts = useMemo(() => {
    const copy = [...filteredByColor]
    switch (sort) {
      case 'lastAdded': {
        const order = context.mode === 'products' ? context.productIds : []
        const index = (id: string) => {
          const i = order.indexOf(id)
          return i === -1 ? order.length : i
        }
        copy.sort((a, b) => index(a.id) - index(b.id))
        return copy
      }
      case 'nameAsc':
        return copy.sort((a, b) => a.name.localeCompare(b.name))
      case 'nameDesc':
        return copy.sort((a, b) => b.name.localeCompare(a.name))
      case 'priceAsc':
        return copy.sort((a, b) => a.mrp - b.mrp)
      case 'priceDesc':
        return copy.sort((a, b) => b.mrp - a.mrp)
      default:
        return copy
    }
  }, [filteredByColor, sort, context])

  if (context.mode === 'userCollections') {
    return (
      <div>
        <ul className="collection-grid">
          {userCollections.map((c) => (
            <li key={c.id}>
              <CollectionCard
                id={c.id}
                name={c.name}
                itemCount={c.productIds.length}
                coverImageUrl={collectionCoverImage(c, productsById)}
              />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (context.mode === 'premadeCollections') {
    return (
      <div>
        <ul className="collection-grid">
          {premadeCollections.map((c) => (
            <li key={c.id}>
              <CollectionCard
                id={c.id}
                name={c.name}
                itemCount={c.productIds.length}
                coverImageUrl={collectionCoverImage(c, productsById)}
              />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div>
      <div className="page-toolbar page-toolbar--filters">
        <label className="filter-field">
          <span>Sort</span>
          <select
            className="input"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
          >
            <option value="lastAdded">Last added</option>
            <option value="nameAsc">Name A–Z</option>
            <option value="nameDesc">Name Z–A</option>
            <option value="priceAsc">Price low–high</option>
            <option value="priceDesc">Price high–low</option>
          </select>
        </label>
        <label className="filter-field">
          <span>Colour</span>
          <select
            className="input"
            value={colorFilter}
            onChange={(e) => setColorFilter(e.target.value)}
          >
            <option value="all">All</option>
            {colorOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ul className="product-grid">
        {sortedProducts.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} onOpen={openPDP} />
          </li>
        ))}
      </ul>
    </div>
  )
}
