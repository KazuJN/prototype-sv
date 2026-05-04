import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import type { Product } from '../types'
import { ProductCard } from '../components/ProductCard'
import { useAppStore } from '../store/useAppStore'

type SortKey = 'lastAdded' | 'nameAsc' | 'nameDesc' | 'priceAsc' | 'priceDesc'

export function CollectionPage() {
  const { id } = useParams<{ id: string }>()
  const getCollectionById = useAppStore((s) => s.getCollectionById)
  const productsById = useAppStore((s) => s.productsById)
  const openPDP = useAppStore((s) => s.openPDP)
  const generateCollectionLink = useAppStore((s) => s.generateCollectionLink)

  const [sort, setSort] = useState<SortKey>('lastAdded')
  const [colorFilter, setColorFilter] = useState<string>('all')

  const collection = id ? getCollectionById(id) : undefined

  const products: Product[] = useMemo(() => {
    if (!collection) return []
    return collection.productIds
      .map((pid) => productsById[pid])
      .filter(Boolean) as Product[]
  }, [collection, productsById])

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
    if (!collection) return []
    const copy = [...filteredByColor]
    const order = collection.productIds
    const index = (pid: string) => {
      const i = order.indexOf(pid)
      return i === -1 ? order.length : i
    }
    switch (sort) {
      case 'lastAdded':
        copy.sort((a, b) => index(a.id) - index(b.id))
        return copy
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
  }, [filteredByColor, sort, collection])

  if (!collection) {
    return <p className="page-muted">Collection not found.</p>
  }

  return (
    <div>
      <div className="page-toolbar">
        <p className="collection-heading">{collection.name}</p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => void generateCollectionLink(collection.id)}
        >
          Generate Link (whole collection)
        </button>
      </div>
      {collection.uniqueLink ? (
        <p className="page-muted" style={{ marginTop: 0, marginBottom: 12 }}>
          Link: {collection.uniqueLink}
        </p>
      ) : null}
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
