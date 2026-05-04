import { NavLink, Outlet } from 'react-router-dom'
import { ProductPDP } from './ProductPDP'
import { useAppStore } from '../store/useAppStore'

export function Layout() {
  const searchQuery = useAppStore((s) => s.searchQuery)
  const setSearchQuery = useAppStore((s) => s.setSearchQuery)

  return (
    <div className="app-shell">
      <header className="app-header">
        <label className="app-header__label">
          Search
          <input
            className="input input--search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search all products & collections"
            autoComplete="off"
          />
        </label>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <nav className="app-nav" aria-label="Main">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
          }
        >
          Profile
        </NavLink>
      </nav>

      <ProductPDP />
    </div>
  )
}
