import type { Metadata } from "next";

import { privacyPolicy } from "@/lib/content/legal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.sections[0].body,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero label="Legal" heading={privacyPolicy.title} />

      <section className="shell pb-20 lg:pb-28">
        <div className="flex max-w-[40rem] flex-col gap-10">
          {privacyPolicy.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="t-h3">{section.heading}</h2>
              <p className="mt-3 text-[1.0625rem] leading-[1.7] text-ink/85">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
