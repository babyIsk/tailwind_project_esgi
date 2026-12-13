import type { Product } from "../_data/products";

type SizeSelectorProps = {
  sizes: Product["bottleSizes"]; // les contenances disponibles avec leur prix
  defaultIndex?: number; // la contenance cochée au départ (la 2e par défaut)
};

/* Choix de la contenance : radios cachés (sr-only), le style "sélectionné" se fait en CSS avec has-checked: */
export default function SizeSelector({
  sizes,
  defaultIndex = 1,
}: SizeSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium">
        Contenance :{" "}
        <span className="font-normal text-stone-700 dark:text-stone-300">
          {sizes[defaultIndex].size}
        </span>
      </legend>

      <div className="grid grid-cols-3 gap-2.5">
        {sizes.map((b, index) => (
          <label
            key={b.size}
            className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border border-stone-500 bg-white px-3 py-3 transition hover:border-stone-900 active:scale-97 has-checked:border-brand-700 has-checked:bg-brand-100 has-checked:ring-1 has-checked:ring-brand-700 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-500 dark:bg-stone-900 dark:hover:border-stone-100 dark:has-checked:border-brand-300 dark:has-checked:bg-brand-900 dark:has-checked:ring-brand-300 dark:has-focus-visible:outline-brand-300"
          >
            {/* radio caché visuellement mais accessible au clavier et aux lecteurs d'écran */}
            <input
              type="radio"
              name="contenance"
              value={b.size}
              defaultChecked={index === defaultIndex}
              className="sr-only"
            />
            <span className="font-medium">{b.size}</span>
            <span className="text-sm text-stone-700 dark:text-stone-300">
              {b.price} €
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
