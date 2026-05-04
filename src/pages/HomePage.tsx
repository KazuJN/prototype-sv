import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CollectionCard } from '../components/CollectionCard'
import { ExternalLinkPromote } from '../components/ExternalLinkPromote'
import { ProductCard } from '../components/ProductCard'
import { collectionCoverImage } from '../lib/collectionCover'
import { useAppStore, filterProductsBySearch } from '../store/useAppStore'

const HOME_PRODUCT_PREVIEW = 4
const HOME_COLLECTION_PREVIEW = 3

function Section({
  title,
  children,
  viewAllTo,
}: {
  title: string
  children: ReactNode
  viewAllTo: string
}) {
  return (
    <section className="home-section">
      <div className="section-head">
        <p className="section-label">{title}</p>
        <Link to={viewAllTo}>View All &gt;</Link>
      </div>
      {children}
    </section>
  )
}

export function HomePage() {
  const isFirstTimeUser = useAppStore((s) => s.isFirstTimeUser)
  const productsById = useAppStore((s) => s.productsById)
  const pastPurchaseIds = useAppStore((s) => s.pastPurchaseIds)
  const recommendedIds = useAppStore((s) => s.recommendedIds)
  const savedProductIds = useAppStore((s) => s.savedProductIds)
  const userCollections = useAppStore((s) => s.userCollections)
  const premadeCollections = useAppStore((s) => s.premadeCollections)
  const searchQuery = useAppStore((s) => s.searchQuery)
  const openPDP = useAppStore((s) => s.openPDP)

  const q = searchQuery.trim()

  if (q) {
    const allProducts = Object.values(productsById)
    const productMatches = filterProductsBySearch(allProducts, searchQuery)
    const qLower = q.toLowerCase()
    const userCollMatches = userCollections.filter((c) =>
      c.name.toLowerCase().includes(qLower),
    )
    const premadeCollMatches = premadeCollections.filter((c) =>
      c.name.toLowerCase().includes(qLower),
    )

    return (
      <div>
        <p className="search-results-hint">
          {productMatches.length} product
          {productMatches.length === 1 ? '' : 's'} match
          {userCollMatches.length + premadeCollMatches.length > 0
            ? ` · ${
                userCollMatches.length + premadeCollMatches.length
              } collection${
                userCollMatches.length + premadeCollMatches.length === 1
                  ? ''
                  : 's'
              }`
            : ''}{' '}
          in catalog
        </p>
        <ul className="product-grid">
          {productMatches.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} onOpen={openPDP} />
            </li>
          ))}
        </ul>
        {userCollMatches.length + premadeCollMatches.length > 0 ? (
          <>
            <p className="section-label search-results-collections-title">
              Collections
            </p>
            <ul className="collection-grid">
              {[...userCollMatches, ...premadeCollMatches].map((c) => (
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
          </>
        ) : null}
        <ExternalLinkPromote />
      </div>
    )
  }

  const sliceIds = (ids: string[]) => ids.slice(0, HOME_PRODUCT_PREVIEW)

  return (
    <div>
      {isFirstTimeUser && (
        <>
          <Section title="Past Purchases" viewAllTo="/list/past-purchases">
            <ul className="product-grid">
              {sliceIds(pastPurchaseIds).map((id) => {
                const p = productsById[id]
                if (!p) return null
                return (
                  <li key={id}>
                    <ProductCard product={p} onOpen={openPDP} />
                  </li>
                )
              })}
            </ul>
          </Section>

          <Section title="Recommended Products" viewAllTo="/list/recommended">
            <ul className="product-grid">
              {sliceIds(recommendedIds).map((id) => {
                const p = productsById[id]
                if (!p) return null
                return (
                  <li key={id}>
                    <ProductCard product={p} onOpen={openPDP} />
                  </li>
                )
              })}
            </ul>
          </Section>

          <Section
            title="Premade collections"
            viewAllTo="/list/premade-collections"
          >
            <ul className="collection-grid">
              {premadeCollections
                .slice(0, HOME_COLLECTION_PREVIEW)
                .map((c) => (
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
          </Section>
        </>
      )}

      {!isFirstTimeUser && (
        <>
          <Section title="Your Products" viewAllTo="/list/your-products">
            {savedProductIds.length === 0 ? (
              <p className="page-muted">No saved products yet.</p>
            ) : (
              <ul className="product-grid">
                {sliceIds(savedProductIds).map((id) => {
                  const p = productsById[id]
                  if (!p) return null
                  return (
                    <li key={id}>
                      <ProductCard product={p} onOpen={openPDP} />
                    </li>
                  )
                })}
              </ul>
            )}
          </Section>

          <Section
            title="Your Collections"
            viewAllTo="/list/your-collections"
          >
            {userCollections.length === 0 ? (
              <p className="page-muted">
                No collections yet. Add from a product.
              </p>
            ) : (
              <ul className="collection-grid">
                {userCollections
                  .slice(0, HOME_COLLECTION_PREVIEW)
                  .map((c) => (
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
            )}
          </Section>

          <Section title="Recommended Products" viewAllTo="/list/recommended">
            <ul className="product-grid">
              {sliceIds(recommendedIds).map((id) => {
                const p = productsById[id]
                if (!p) return null
                return (
                  <li key={id}>
                    <ProductCard product={p} onOpen={openPDP} />
                  </li>
                )
              })}
            </ul>
          </Section>

          <Section
            title="Premade collections"
            viewAllTo="/list/premade-collections"
          >
            <ul className="collection-grid">
              {premadeCollections
                .slice(0, HOME_COLLECTION_PREVIEW)
                .map((c) => (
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
          </Section>
        </>
      )}

      <ExternalLinkPromote />
    </div>
  )
}
