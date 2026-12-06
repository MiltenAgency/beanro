import { Button } from "@/components/Buttons";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col items-center justify-center pt-28 pb-20 text-center">
      <p className="t-mark">404</p>
      <h1 className="t-h3 mt-6">This page doesn&apos;t exist</h1>
      <p className="t-body mt-3 max-w-sm text-stone">The link may be old, or the address may have a typo.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" label="Go to the homepage" />
        <Button href="/menu" label="See the menu" tone="ghost" />
      </div>
    </section>
  );
}
