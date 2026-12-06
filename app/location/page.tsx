import type { Metadata } from "next";

import { locationHero } from "@/lib/content/locations";
import { PageHero } from "@/components/PageHero";
import { Locations } from "@/components/Locations";
import { Faq } from "@/components/Faq";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "Visit",
  description: "Komorebi Teahouse in Kyoto, Venice and SoHo: hours and addresses.",
};

export default function LocationPage() {
  return (
    <>
      <PageHero heading={locationHero.heading} body={locationHero.body} />
      <div className="shell pb-12">
        <Locations detailed />
      </div>
      <Faq />
      <ClosingCta />
    </>
  );
}
