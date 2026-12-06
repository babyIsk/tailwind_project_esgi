type SectionTitleProps = { eyebrow: string; title: string };

export default function SectionTitle({
  eyebrow,
  title,
}: SectionTitleProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-[0.2em] text-brand-700 uppercase">
        {eyebrow}
      </p>
      <h2
        className="font-display text-4xl font-medium tracking-[-0.01em]"
      >
        {title}
      </h2>
    </div>
  );
}
