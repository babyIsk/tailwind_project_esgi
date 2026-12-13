import { useParams } from 'react-router'

// La Navbar et le Footer sont déjà affichés autour de toutes les pages par App.tsx :
// pas besoin de les importer ici.
export default function ProductDetail() {
  // Récupère l'id présent dans l'URL : /produit/:id
  const { id } = useParams()

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
      <h1 className="font-display text-4xl font-semibold text-stone-900 dark:text-stone-100">
        Fiche produit
      </h1>
      <p className="mt-2 text-stone-700 dark:text-stone-300">Produit n° {id}</p>
    </section>
  )
}
