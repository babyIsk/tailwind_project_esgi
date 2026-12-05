import { Link } from 'react-router'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-slate-800 px-6 py-4 text-white">
      <Link to="/" className="text-xl font-bold">
        Mon site
      </Link>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-blue-400">Accueil</Link>
        <Link to="/products/1" className="hover:text-blue-400">Produit</Link>
        <Link to="/login" className="hover:text-blue-400">Connexion</Link>
        <Link to="/register" className="hover:text-blue-400">Inscription</Link>
      </div>
    </nav>
  )
}
