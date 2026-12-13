import type { ReactNode } from "react";
import { ChevronRightIcon } from "./icons";

type AccordionProps = {
  title: string; // le texte cliquable
  children: ReactNode; // le contenu affiché quand on ouvre
};

/* Accordéon : <details> s'ouvre et se ferme tout seul, sans JavaScript.
   group sur <details> + group-open: sur la flèche pour la faire tourner quand c'est ouvert. */
export default function Accordion({ title, children }: AccordionProps) {
  return (
    <details className="group border-t border-stone-200 dark:border-stone-700">
      {/* list-none + [&::-webkit-details-marker]:hidden : enlève le triangle par défaut */}
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-medium transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:hover:text-brand-300 dark:focus-visible:outline-brand-300 [&::-webkit-details-marker]:hidden">
        {title}
        <span className="rotate-90 transition-transform group-open:-rotate-90">
          <ChevronRightIcon />
        </span>
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  );
}
