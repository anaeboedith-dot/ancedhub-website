import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import { CtaBand, PageHero } from "@/components/ui";
import { getCaseStudies } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Our work",
  description: "Automations, helpdesks, websites, online stores and custom software delivered for growing businesses.",
};

export default async function Work() {
  const items = await getCaseStudies();
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Businesses that stopped doing it all by hand."
        lead="Automations, helpdesks, websites, online stores and custom software, delivered and handed over with the team trained to run them."
      />
      <section className="px-[5%] pb-[104px] pt-[72px]">
        <div className="wrap"><WorkGrid items={items} /></div>
      </section>
      <CtaBand title="Want results like these in your business?" />
    </>
  );
}
