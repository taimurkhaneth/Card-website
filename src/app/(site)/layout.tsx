import { isStaff } from "@/lib/roles";
import "@fontsource/great-vibes/400.css";
import "../(home)/home.css";
import { currentUser } from "@/lib/auth";
import { SiteNav } from "@/components/home/SiteNav";
import { SiteFooter } from "@/components/home/SiteFooter";
import { PageGarden } from "@/components/home/Deco";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <div className="nr">
      <SiteNav solid signedIn={!!user} isAdmin={isStaff(user?.role)} />
      <main>{children}</main>
      <PageGarden />
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
