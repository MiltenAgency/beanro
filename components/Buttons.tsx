import Link from "next/link";
import clsx from "clsx";

type Tone = "ink" | "paper" | "froth" | "ghost" | "ghost-light";

const tones: Record<Tone, string> = {
  ink: "bg-ink text-paper hover:bg-shade",
  paper: "bg-paper text-ink hover:bg-white",
  froth: "bg-froth text-ink hover:bg-froth-soft",
  ghost: "text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/50",
  "ghost-light": "text-paper ring-1 ring-inset ring-paper/40 hover:ring-paper/80 hover:bg-paper/10",
};

interface ButtonProps {
  href: string;
  label: string;
  tone?: Tone;
  size?: "md" | "lg";
  className?: string;
}

/** Pill link. External URLs open in a new tab. */
export function Button({ href, label, tone = "ink", size = "md", className }: ButtonProps) {
  const external = /^https?:/.test(href);
  const classes = clsx(
    "inline-flex items-center justify-center rounded-full font-medium tracking-[-0.01em] whitespace-nowrap",
    "transition-[background-color,box-shadow,color,transform] duration-200 active:scale-[0.98]",
    size === "md" ? "h-11 px-5 text-[0.9375rem]" : "h-13 px-7 text-base",
    tones[tone],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {label}
    </Link>
  );
}

/** Text link with an underline that draws in on hover. */
export function TextLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-1.5 font-medium",
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:0%_1px] group-hover:bg-right-bottom">
        {label}
      </span>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
