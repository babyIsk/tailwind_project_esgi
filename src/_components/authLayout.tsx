import type { ReactNode } from "react";
import { NavLink } from "react-router";
import { GiftIcon, HeartIcon, SparkleIcon, TruckIcon } from "./icons";
import florabloom from "../_assets/products/florabloom.png";
import oudEssentiel from "../_assets/products/oud-essentiel.png";
import patchouliArdent from "../_assets/products/patchouli-ardent.png";

const perks = [
  {
    title: "2 échantillons offerts",
    text: "À chaque commande",
    icon: <GiftIcon />,
  },
  {
    title: "−10 % de bienvenue",
    text: "Sur la première commande",
    icon: <SparkleIcon />,
  },
  {
    title: "Liste d’envies",
    text: "Sauvegardée sur tous vos appareils",
    icon: <HeartIcon />,
  },
  { title: "Suivi de commande", text: "En temps réel", icon: <TruckIcon /> },
];

const tabs = [
  { to: "/connexion", label: "Connexion" },
  { to: "/inscription", label: "Inscription" },
];

const bottles = [oudEssentiel, florabloom, patchouliArdent];

const tabBase =
  "-mb-px inline-flex min-h-12 items-center justify-center border-b-2 text-base font-medium tracking-[0.12em]uppercase transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-500 dark:focus-visible:outline-brand-300";
const tabActive =
  "border-brand-700 text-stone-900 dark:border-brand-300 dark:text-stone-100";
const tabInactive =
  "border-transparent text-stone-700 hover:border-stone-400 hover:text-stone-900 active:text-brand-800 dark:text-stone-300 dark:hover:border-stone-500 dark:hover:text-stone-100 dark:active:text-brand-200";

type AuthLayoutProps = { title: string; intro: string; children: ReactNode };

export default function AuthLayout({
  title,
  intro,
  children,
}: AuthLayoutProps) {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:px-8 lg:py-16 xl:gap-24">
      <section
        aria-labelledby="auth-title"
        className="self-center rounded-3xl border border-stone-200 bg-white p-6 shadow-xl sm:p-10 dark:border-stone-800 dark:bg-stone-900 dark:shadow-none"
      >
        <nav
          aria-label="Espace client"
          className="grid grid-cols-2 border-b border-stone-200 dark:border-stone-700"
        >
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                `${tabBase} ${isActive ? tabActive : tabInactive}`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
        <h1
          id="auth-title"
          className="mt-8 font-display text-3xl font-medium tracking-[-0.01em] md:text-4xl"
        >
          {title}
        </h1>
        <p className="mt-2 text-stone-700 dark:text-stone-300">{intro}</p>
        <div className="mt-8">{children}</div>
      </section>

      <aside
        aria-labelledby="auth-perks-title"
        className="flex flex-col gap-10 rounded-3xl bg-brand-100 p-8 sm:p-10 lg:order-first lg:min-h-160 lg:justify-between lg:p-14 dark:bg-brand-900"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-800 uppercase dark:text-brand-100">
            Le Cercle Sillage
          </p>
          <h2
            id="auth-perks-title"
            className="mt-4 font-display text-4xl font-medium tracking-tight text-balance lg:text-5xl"
          >
            Votre parfumerie, en plus personnelle.
          </h2>
        </div>

        <div aria-hidden="true" className="flex items-end gap-2">
          {bottles.map((bottle, index) => (
            <img
              key={bottle}
              src={bottle}
              alt=""
              className={`w-auto ${index === 1 ? "h-44 sm:h-48 xl:h-56" : "h-32 sm:h-36 xl:h-44"}`}
            />
          ))}
        </div>

        <ul className="flex flex-col gap-5">
          {perks.map((perk) => (
            <li key={perk.title} className="flex items-center gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-brand-800 dark:bg-brand-950 dark:text-brand-200">
                {perk.icon}
              </span>
              <span className="flex flex-col">
                <span className="font-medium">{perk.title}</span>
                <span className="text-sm text-stone-700 dark:text-brand-100">
                  {perk.text}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
