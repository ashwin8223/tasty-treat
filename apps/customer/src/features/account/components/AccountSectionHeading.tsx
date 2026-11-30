type AccountSectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function AccountSectionHeading({
  eyebrow,
  title,
  description,
}: AccountSectionHeadingProps) {
  return (
    <div className="mb-7">
      <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.16em] text-accent">
        {eyebrow}
      </span>

      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-(--foreground) sm:text-3xl">
        {title}
      </h2>

      <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted)">
        {description}
      </p>
    </div>
  );
}
