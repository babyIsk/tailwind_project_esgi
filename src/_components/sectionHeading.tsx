type SectionHeadingProps = { id: string; eyebrow: string; title: string };

/** Sur-titre en capitales + titre de section (h2) en police display. */
export default function SectionHeading({
  id,
  eyebrow,
  title,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-[0.2em] text-brand-700 uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-4xl font-medium tracking-[-0.01em]"
      >
        {title}
      </h2>
    </div>
  );
}
