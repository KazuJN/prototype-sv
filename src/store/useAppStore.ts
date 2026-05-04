/**
 * In-memory only — no localStorage / persist. Refresh resets collections & session.
 */
import { create } from 'zustand'
import type { Collection, Product } from '../types'
import {
  MOCK_PAST_PURCHASE_IDS,
  MOCK_PREMADE_COLLECTIONS,
  MOCK_PRODUCTS,
  MOCK_RECOMMENDED_IDS,
  productsById,
} from '../data/mock'

export type PDPPhase = 'details' | 'pickCollection' | 'newCollection'

function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 8)
}

function mockShortProductLink(productId: string): string {
  return `https://sv.aff/${productId}-${randomSuffix()}`
}

function mockShortCollectionLink(collectionId: string): string {
  return `https://sv.aff/c/${collectionId}-${randomSuffix()}`
}

function mockShortFromExternalUrl(_raw: string): string {
  return `https://sv.aff/x/${randomSuffix()}`
}

type AppState = {
  isFirstTimeUser: boolean
  productsById: Record<string, Product>
  userCollections: Collection[]
  premadeCollections: Collection[]
  pastPurchaseIds: string[]
  recommendedIds: string[]
  /** Returning-user "Your Products" — distinct product ids the user has touched. */
  savedProductIds: string[]
  searchQuery: string
  pdpProductId: string | null
  pdpOpen: boolean
  pdpPhase: PDPPhase
  /** Product id -> generated affiliate URL */
  generatedProductLinks: Record<string, string>
  promotePasteValue: string
  promoteOutputLink: string
  setSearchQuery: (q: string) => void
  setFirstTimeUser: (v: boolean) => void
  openPDP: (productId: string) => void
  closePDP: () => void
  setPDPPhase: (phase: PDPPhase) => void
  generateProductLink: (productId: string) => Promise<void>
  copyProductLink: (productId: string) => Promise<void>
  beginAddToCollection: () => void
  addProductToCollection: (
    productId: string,
    collectionId: string,
  ) => void
  createCollectionWithProduct: (name: string, productId: string) => string
  generateCollectionLink: (collectionId: string) => Promise<void>
  setPromotePasteValue: (raw: string) => void
  getCollectionById: (id: string) => Collection | undefined
}

export const useAppStore = create<AppState>((set, get) => ({
  isFirstTimeUser: true,
  productsById: productsById(MOCK_PRODUCTS),
  userCollections: [],
  premadeCollections: MOCK_PREMADE_COLLECTIONS.map((c) => ({ ...c })),
  pastPurchaseIds: [...MOCK_PAST_PURCHASE_IDS],
  recommendedIds: [...MOCK_RECOMMENDED_IDS],
  savedProductIds: [],
  searchQuery: '',
  pdpProductId: null,
  pdpOpen: false,
  pdpPhase: 'details',
  generatedProductLinks: {},
  promotePasteValue: '',
  promoteOutputLink: '',

  setSearchQuery: (q) => set({ searchQuery: q }),
  setFirstTimeUser: (v) => set({ isFirstTimeUser: v }),

  openPDP: (productId) =>
    set({
      pdpProductId: productId,
      pdpOpen: true,
      pdpPhase: 'details',
    }),

  closePDP: () =>
    set({
      pdpOpen: false,
      pdpProductId: null,
      pdpPhase: 'details',
    }),

  setPDPPhase: (phase) => set({ pdpPhase: phase }),

  generateProductLink: async (productId) => {
    const existing = get().generatedProductLinks[productId]
    if (existing) {
      await navigator.clipboard.writeText(existing)
      return
    }
    const url = mockShortProductLink(productId)
    set((s) => ({
      generatedProductLinks: { ...s.generatedProductLinks, [productId]: url },
      savedProductIds: Array.from(new Set([...s.savedProductIds, productId])),
      isFirstTimeUser: false,
    }))
    await navigator.clipboard.writeText(url)
  },

  copyProductLink: async (productId) => {
    const url = get().generatedProductLinks[productId]
    if (url) await navigator.clipboard.writeText(url)
  },

  beginAddToCollection: () => set({ pdpPhase: 'pickCollection' }),

  addProductToCollection: (productId, collectionId) => {
    const col = get().userCollections.find((c) => c.id === collectionId)
    if (!col) return
    const without = col.productIds.filter((id) => id !== productId)
    const nextIds = [productId, ...without]
    set((s) => ({
      isFirstTimeUser: false,
      savedProductIds: Array.from(new Set([...s.savedProductIds, productId])),
      userCollections: s.userCollections.map((c) =>
        c.id === collectionId
          ? { ...c, productIds: nextIds }
          : c,
      ),
    }))
  },

  createCollectionWithProduct: (name, productId) => {
    const id = `uc_${Date.now()}_${randomSuffix()}`
    const collection: Collection = {
      id,
      name: name.trim() || 'Untitled',
      uniqueLink: '',
      productIds: [productId],
      createdAt: Date.now(),
    }
    set((s) => ({
      isFirstTimeUser: false,
      savedProductIds: Array.from(new Set([...s.savedProductIds, productId])),
      userCollections: [collection, ...s.userCollections],
    }))
    return id
  },

  generateCollectionLink: async (collectionId) => {
    const url = mockShortCollectionLink(collectionId)
    set((s) => ({
      userCollections: s.userCollections.map((c) =>
        c.id === collectionId ? { ...c, uniqueLink: url } : c,
      ),
      premadeCollections: s.premadeCollections.map((c) =>
        c.id === collectionId ? { ...c, uniqueLink: url } : c,
      ),
    }))
    await navigator.clipboard.writeText(url)
  },

  setPromotePasteValue: (raw) =>
    set({
      promotePasteValue: raw,
      promoteOutputLink: raw.trim() ? mockShortFromExternalUrl(raw) : '',
    }),

  getCollectionById: (id) => {
    const s = get()
    return (
      s.userCollections.find((c) => c.id === id) ??
      s.premadeCollections.find((c) => c.id === id)
    )
  },
}))

export function filterProductsBySearch(
  products: Product[],
  q: string,
): Product[] {
  const t = q.trim().toLowerCase()
  if (!t) return products
  return products.filter((p) => p.name.toLowerCase().includes(t))
}
