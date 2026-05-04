import { Link } from 'react-router-dom'

type Props = {
  id: string
  name: string
  itemCount: number
  coverImageUrl: string | null
}

export function CollectionCard({
  id,
  name,
  itemCount,
  coverImageUrl,
}: Props) {
  return (
    <Link className="collection-card" to={`/collection/${id}`}>
      <div className="collection-card__cover-wrap">
        {coverImageUrl ? (
          <img
            className="collection-card__cover"
            src={coverImageUrl}
            alt=""
            loading="lazy"
          />
        ) : null}
      </div>
      <div className="collection-card__body">
        <p className="collection-card__name">{name}</p>
        <p className="collection-card__meta">
          {itemCount} item{itemCount === 1 ? '' : 's'}
        </p>
      </div>
    </Link>
  )
}
