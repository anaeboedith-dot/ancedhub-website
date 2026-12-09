import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { contact } = await getSettings();
  return (
    <div className="site">
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter contact={contact} />
    </div>
  );
}
