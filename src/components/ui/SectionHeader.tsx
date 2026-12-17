import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Chapter header: a ruled top edge, the chapter number set as signage,
 * a condensed uppercase title and the summary pinned to the right column.
 */
export function SectionHeader({
  eyebrow,
  title,
  titleAccent,
  description,
  className,
}: SectionHeaderProps) {
  const [rawNum, ...rest] = eyebrow.split("//").map((p) => p.trim());
  const hasNum = rest.length > 0;
  const num = hasNum ? rawNum : "—";
  const label = hasNum ? rest.join(" // ") : rawNum;

  return (
    <header className={cn("relative", className)}>
      <div aria-hidden="true" className="ruler-top h-2 w-full" />
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 pt-6 lg:grid-cols-12">
        <div className="flex items-baseline gap-4 lg:col-span-2 lg:flex-col lg:gap-1">
          <span className="font-display text-5xl leading-none font-black tracking-tight text-[var(--flare)] lg:text-7xl">
            {num}
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[var(--muted)]">
            {label}
          </span>
        </div>

        <h2 className="text-balance text-[2.6rem] leading-[0.88] text-[var(--text)] sm:text-6xl lg:col-span-7 lg:text-[5.2rem]">
          {title}
          {titleAccent && (
            <>
              {" "}
              <span className="text-[var(--flare)]">{titleAccent}</span>
            </>
          )}
        </h2>

        <p className="max-w-md self-end text-pretty text-[0.95rem] leading-relaxed text-[var(--muted-strong)] lg:col-span-3">
          {description}
        </p>
      </div>
    </header>
  );
}
