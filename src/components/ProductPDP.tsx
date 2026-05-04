import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'

export function ProductPDP() {
  const navigate = useNavigate()
  const pdpOpen = useAppStore((s) => s.pdpOpen)
  const pdpProductId = useAppStore((s) => s.pdpProductId)
  const pdpPhase = useAppStore((s) => s.pdpPhase)
  const productsById = useAppStore((s) => s.productsById)
  const userCollections = useAppStore((s) => s.userCollections)
  const generatedProductLinks = useAppStore((s) => s.generatedProductLinks)
  const closePDP = useAppStore((s) => s.closePDP)
  const setPDPPhase = useAppStore((s) => s.setPDPPhase)
  const generateProductLink = useAppStore((s) => s.generateProductLink)
  const copyProductLink = useAppStore((s) => s.copyProductLink)
  const beginAddToCollection = useAppStore((s) => s.beginAddToCollection)
  const addProductToCollection = useAppStore((s) => s.addProductToCollection)
  const createCollectionWithProduct = useAppStore(
    (s) => s.createCollectionWithProduct,
  )

  const [newCollectionName, setNewCollectionName] = useState('')

  if (!pdpOpen || !pdpProductId) return null

  const product = productsById[pdpProductId]
  if (!product) return null

  const hasLink = Boolean(generatedProductLinks[pdpProductId])

  const handleBackdrop = () => closePDP()

  const finishAddToExisting = (collectionId: string) => {
    addProductToCollection(pdpProductId, collectionId)
    closePDP()
    window.alert('Added to collection.')
    navigate(`/collection/${collectionId}`)
  }

  const finishNewCollection = (e: FormEvent) => {
    e.preventDefault()
    const id = createCollectionWithProduct(newCollectionName, pdpProductId)
    setNewCollectionName('')
    closePDP()
    navigate(`/collection/${id}`)
  }

  return (
    <>
      <div
        role="presentation"
        className="pdp-backdrop"
        onClick={handleBackdrop}
      />
      <div className="pdp-dock">
        <div className="pdp-sheet">
        {pdpPhase === 'details' && (
          <>
            <img
              className="pdp-sheet__hero"
              src={product.imageUrl}
              alt=""
            />
            <h2 className="pdp-sheet__title">{product.name}</h2>
            <p className="pdp-sheet__detail">
              <strong>Sizes:</strong> {product.sizes.join(', ')}
            </p>
            <p className="pdp-sheet__detail">
              <strong>Colours:</strong> {product.colors.join(', ')}
            </p>
            <p className="pdp-sheet__detail">
              <strong>MRP:</strong> ${product.mrp.toFixed(2)}
            </p>
            <p className="pdp-sheet__detail">
              <strong>Commission:</strong> {product.commissionPercentage}%
            </p>
            <div className="pdp-sheet__actions">
              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={() =>
                  hasLink
                    ? void copyProductLink(product.id)
                    : void generateProductLink(product.id)
                }
              >
                {hasLink ? 'Copy Link' : 'Generate Link'}
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--block"
                onClick={() => {
                  if (userCollections.length === 0) setPDPPhase('newCollection')
                  else beginAddToCollection()
                }}
              >
                Add to Collection
              </button>
            </div>
          </>
        )}

        {pdpPhase === 'pickCollection' && (
          <>
            <h3 className="pdp-sheet__heading">Choose collection</h3>
            <ul className="pdp-collection-list">
              {userCollections.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className="btn btn--secondary btn--block"
                    onClick={() => finishAddToExisting(c.id)}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
            <div className="pdp-sheet__actions-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setPDPPhase('newCollection')}
              >
                Add to New Collection
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setPDPPhase('details')}
              >
                Back
              </button>
            </div>
          </>
        )}

        {pdpPhase === 'newCollection' && (
          <form onSubmit={finishNewCollection}>
            <h3 className="pdp-sheet__heading">New collection</h3>
            <label className="pdp-field">
              Name
              <input
                className="input"
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                placeholder="e.g. Summer Wear"
              />
            </label>
            <div className="pdp-sheet__actions">
              <button type="submit" className="btn btn--primary btn--block">
                Create &amp; add product
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--block"
                onClick={() =>
                  setPDPPhase(
                    userCollections.length ? 'pickCollection' : 'details',
                  )
                }
              >
                Back
              </button>
            </div>
          </form>
        )}
        </div>
        <div className="pdp-dock__toolbar">
          <button
            type="button"
            className="pdp-close"
            aria-label="Close"
            onClick={(e) => {
              e.stopPropagation()
              closePDP()
            }}
          >
            Close
          </button>
        </div>
      </div>
    </>
  )
}
