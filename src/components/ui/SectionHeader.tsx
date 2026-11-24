import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  titleAccent,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start text-left",
        className
      )}
    >
      <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-balance text-3xl font-bold tracking-[-0.035em] text-[var(--text)] sm:text-4xl lg:text-[2.95rem] lg:leading-[1.08]">
        {title}{" "}
        {titleAccent && (
          <span className="font-serif text-[1.08em] italic font-normal bg-gradient-to-r from-[#EDF1F7] via-[#7DD3FC] to-[#38BDF8] bg-clip-text text-transparent">
            {titleAccent}
          </span>
        )}
      </h2>

      <p className="text-pretty text-base leading-relaxed text-[var(--muted)] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
