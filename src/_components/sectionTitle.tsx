type SectionTitleProps = { eyebrow: string; title: string };

export default function SectionTitle({
  eyebrow,
  title,
}: SectionTitleProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-[0.2em] text-brand-700 uppercase dark:text-brand-300">
        {eyebrow}
      </p>
      <h2
        className="font-display text-3xl font-medium lg:text-4xl tracking-[-0.01em]"
      >
        {title}
      </h2>
    </div>
  );
}
