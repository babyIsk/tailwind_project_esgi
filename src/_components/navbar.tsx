import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  UserIcon,
} from "./icons";

// tous les liens à afficher avec un link.map (faux liens)
const links = [
  "Nouveautés",
  "Parfums femme",
  "Parfums homme",
  "Unisexe",
  "Coffrets",
  "Marques",
  "Offres",
];

const iconBtn =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-stone-900 transition hover:bg-stone-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:text-stone-100 dark:hover:bg-stone-800 dark:focus-visible:outline-brand-300";

export default function Navbar() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const [open, setOpen] = useState(false);

  const themeBtn = () => (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-pressed={dark}
      aria-label={dark ? "Activer le mode clair" : "Activer le mode sombre"}
      className={iconBtn}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-50/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-y-3 px-4 py-3 md:px-8 lg:flex lg:h-20 lg:gap-10 lg:py-0">
        {/* Burger : mobile et tablette uniquement */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className={`${iconBtn} justify-self-start lg:hidden`}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        <Link
          to="/"
          className="justify-self-center font-display text-xl leading-none font-semibold tracking-[.18em] text-stone-900 hover:text-brand-700 sm:text-2xl md:text-3xl dark:text-stone-100 dark:hover:text-brand-300"
        >
          SILLAGE
        </Link>

        <div className="flex items-center justify-self-end sm:gap-1 lg:order-last">
          {themeBtn()}
          <Link
            to="/connexion"
            aria-label="Mon compte : connexion ou inscription"
            className={iconBtn}
          >
            <UserIcon />
          </Link>
          <a href="#" aria-label="Mes envies" className={iconBtn}>
            <HeartIcon />
          </a>
          <a href="#" aria-label="Panier" className={iconBtn}>
            <BagIcon />
          </a>
        </div>

        <form
          role="search"
          action="#"
          className="relative col-span-3 flex items-center lg:mx-auto lg:max-w-xl lg:flex-1"
        >
          <label htmlFor="q" className="sr-only">
            Rechercher un parfum, une marque, une note
          </label>
          <span className="pointer-events-none absolute left-4 text-stone-600 dark:text-stone-400">
            <SearchIcon />
          </span>
          <input
            id="q"
            type="search"
            placeholder="Rechercher un parfum, une marque, une note…"
            className="min-h-11 w-full rounded-full border border-stone-500 bg-white py-2.5 pr-4 pl-11 text-sm text-stone-900 placeholder:text-stone-600 focus:border-brand-500 focus:outline-none dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-400"
          />
        </form>
      </div>

      <nav
        id="menu-principal"
        aria-label="Navigation principale"
        className={`${open ? "block" : "hidden"} mx-auto max-w-7xl border-t border-stone-200 px-4 md:px-8 lg:block dark:border-stone-800`}
      >
        <ul className="flex flex-col py-2 lg:flex-row lg:justify-center lg:gap-10 lg:py-0">
          {links.map((label) => (
            <li key={label}>
              <a
                href="#"
                className={`group relative inline-flex min-h-11 items-center text-sm font-medium transition-colors ${
                  label === "Offres"
                    ? "text-brand-700 dark:text-brand-300"
                    : "text-stone-700 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100"
                }`}
              >
                {label}
                <span className="absolute inset-x-0 bottom-2 h-0.5 origin-left scale-x-0 bg-brand-700 transition-transform duration-250 group-hover:scale-x-100 dark:bg-brand-300" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
