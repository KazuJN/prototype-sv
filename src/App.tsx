import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { ListPage } from './pages/ListPage'
import { CollectionPage } from './pages/CollectionPage'
import { ProfilePage } from './pages/ProfilePage'

export default function App() {
  return (
    <BrowserRouter
      basename={import.meta.env.BASE.replace(/\/$/, '') || '/'}
    >
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="list/:segment" element={<ListPage />} />
          <Route path="collection/:id" element={<CollectionPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="promote" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
