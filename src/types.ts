export type Product = {
  id: string
  name: string
  mrp: number
  commissionPercentage: number
  sizes: string[]
  colors: string[]
  /** Placeholder image URL for grid / PDP */
  imageUrl: string
}

export type Collection = {
  id: string
  name: string
  uniqueLink: string
  productIds: string[]
  createdAt: number
}
