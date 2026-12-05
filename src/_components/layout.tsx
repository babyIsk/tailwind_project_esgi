import { Outlet } from 'react-router'
import Navbar from './navbar'
import Footer from './footer'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* La page correspondant à l'URL s'affiche ici */}
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
