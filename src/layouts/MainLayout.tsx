import { Outlet } from 'react-router'
import Header from '../components/Header/Header.tsx'
import Footer from '../components/Footer/Footer.tsx'
import './MainLayout.css'

export default function MainLayout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        דלג לתוכן הראשי
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
