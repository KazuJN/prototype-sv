import type { Collection, Product } from '../types'

export function collectionCoverImage(
  c: Collection,
  productsById: Record<string, Product>,
): string | null {
  for (const id of c.productIds) {
    const url = productsById[id]?.imageUrl
    if (url) return url
  }
  return null
}
