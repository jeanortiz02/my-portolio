interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, description, className = '' }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}>
      <div>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          {eyebrow}
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold tracking-[-0.035em] text-zinc-950 sm:text-4xl dark:text-white">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-base leading-7 text-zinc-600 dark:text-zinc-300">{description}</p>
      ) : null}
    </div>
  )
}
