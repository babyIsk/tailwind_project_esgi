import { ChevronRightIcon } from "./icons";

const link =
  "rounded-sm text-stone-700 underline-offset-4 transition-colors hover:text-brand-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 active:text-brand-900 dark:text-stone-300 dark:hover:text-brand-300 dark:focus-visible:outline-brand-300 dark:active:text-brand-400";

/** Fil d'Ariane factice (template) : liens href="#", le dernier élément est la page actuelle. */
export default function Breadcrumb({ items }: { items: string[] }) {
  return (
    <nav aria-label="Fil d’Ariane">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {items.map((label, index) => (
          <li key={label} className="flex items-center gap-2">
            {index === items.length - 1 ? (
              <span
                aria-current="page"
                className="font-medium text-stone-900 dark:text-stone-100"
              >
                {label}
              </span>
            ) : (
              <>
                <a href="#" className={link}>
                  {label}
                </a>
                {/* séparateur décoratif : l'icône est en aria-hidden */}
                <span className="text-stone-600 dark:text-stone-400">
                  <ChevronRightIcon />
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
