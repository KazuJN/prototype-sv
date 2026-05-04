import { useAppStore } from '../store/useAppStore'

export function ProfilePage() {
  const isFirstTimeUser = useAppStore((s) => s.isFirstTimeUser)
  const setFirstTimeUser = useAppStore((s) => s.setFirstTimeUser)

  return (
    <div>
      <p>Prototype controls:</p>
      <label>
        <input
          type="checkbox"
          checked={isFirstTimeUser}
          onChange={(e) => setFirstTimeUser(e.target.checked)}
        />{' '}
        First-time user (Home shows Past Purchases + Recommended + Premade)
      </label>
      <p className="page-muted" style={{ marginTop: 16 }}>
        Uncheck to simulate a returning user (Your Products, Your Collections,
        etc.). Creating a collection or adding to one automatically switches to
        returning.
      </p>
    </div>
  )
}
