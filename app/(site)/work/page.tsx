import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/ui";
import { getCaseStudies } from "@/lib/data";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Automation, Software and Website Projects",
  description: "Case studies of automations, helpdesks, websites, online stores and custom software delivered for growing businesses, with the results.",
  path: "/work",
});

export default async function Work() {
  const items = await getCaseStudies();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Our work", path: "/work" }])} />
      <PageHero
        eyebrow="Automation, software and website projects"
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
