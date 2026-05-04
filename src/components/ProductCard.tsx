import type { Product } from '../types'

type Props = {
  product: Product
  onOpen: (id: string) => void
}

export function ProductCard({ product, onOpen }: Props) {
  return (
    <button
      type="button"
      className="product-card"
      onClick={() => onOpen(product.id)}
    >
      <img
        className="product-card__media"
        src={product.imageUrl}
        alt=""
        loading="lazy"
        width={280}
        height={280}
      />
      <div className="product-card__body">
        <span className="product-card__name">{product.name}</span>
        <div className="product-card__row">
          <span className="product-card__price">${product.mrp.toFixed(2)}</span>
          <span className="product-card__badge">
            {product.commissionPercentage}% comm.
          </span>
        </div>
      </div>
    </button>
  )
}
