import clsx from "clsx";

interface PageHeroProps {
  label?: string;
  heading: string;
  body?: string;
  className?: string;
}

/** Inner-page header: a small label, a wide uppercase headline, a short intro. */
export function PageHero({ label, heading, body, className }: PageHeroProps) {
  return (
    <section className={clsx("shell pt-32 pb-12 sm:pt-40 lg:pb-16", className)}>
      {label && <p className="t-label text-stone">{label}</p>}
      <h1 className={clsx("t-h1 max-w-[14em] uppercase", label && "mt-4")}>{heading}</h1>
      {body && <p className="t-lede mt-6 max-w-[36rem] text-stone">{body}</p>}
    </section>
  );
}
