import { Route, Routes } from 'react-router'
import Home from '../pages/Home/Home.tsx'
import Accessibility from '../pages/Accessibility/Accessibility.tsx'
import Privacy from '../pages/Privacy/Privacy.tsx'
import MainLayout from './MainLayout.tsx'
import LegalLayout from './LegalLayout.tsx'
import ScrollManager from './ScrollManager.tsx'

export default function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="*" element={<Home />} />
        </Route>
        <Route element={<LegalLayout />}>
          <Route path="accessibility" element={<Accessibility />} />
          <Route path="privacy" element={<Privacy />} />
        </Route>
      </Routes>
    </>
  )
}
