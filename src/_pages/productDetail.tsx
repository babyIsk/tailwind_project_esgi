
export default function ProductDetail() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900">
      <div className="rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-blue-600">Détails du produit</h1>
        <p className="mt-2 text-gray-500">React + TypeScript + Tailwind v4</p>
        <button className="cursor-pointer mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Cliquer
        </button>
      </div>
    </div>
  )
}