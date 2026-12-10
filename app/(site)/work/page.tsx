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
        eyebrow="Our work"
        title="Projects we have delivered, and what changed for each business."
        lead="Automations, customer service helpdesks, websites, online stores and custom software, each one handed over with the team trained to run it. Use the buttons below to show the type of project you are interested in, then open any project to see what we did and the result."
      />
      <section className="px-[5%] pb-[104px] pt-[72px]">
        <div className="wrap"><WorkGrid items={items} /></div>
      </section>
      <CtaBand title="Want results like these in your business?" lead="Book a free 30-minute call and we will show you what a project like this would look like for you, and what it would change." />
    </>
  );
}
