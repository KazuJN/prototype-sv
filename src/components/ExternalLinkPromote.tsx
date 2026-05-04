import { useAppStore } from '../store/useAppStore'

/** External URL → mocked affiliate link (Flow 4), embedded on Home. */
export function ExternalLinkPromote() {
  const promotePasteValue = useAppStore((s) => s.promotePasteValue)
  const promoteOutputLink = useAppStore((s) => s.promoteOutputLink)
  const setPromotePasteValue = useAppStore((s) => s.setPromotePasteValue)

  return (
    <section className="promote-block" aria-label="Convert external product link">
      <p className="promote-block__title">Link from any URL</p>
      <p className="promote-block__hint">
        Paste a product URL to preview a mocked affiliate short link.
      </p>
      <label>
        <span className="visually-hidden">Product URL</span>
        <input
          className="input input--search"
          type="url"
          value={promotePasteValue}
          onChange={(e) => setPromotePasteValue(e.target.value)}
          placeholder="https://example.com/product/..."
          autoComplete="off"
        />
      </label>
      {promoteOutputLink ? (
        <p className="promote-block__output">
          <strong>Affiliate link:</strong> {promoteOutputLink}
        </p>
      ) : null}
    </section>
  )
}
