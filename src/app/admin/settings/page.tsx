import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/repo";
import { PageHead } from "@/components/admin/PageHead";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function Settings() {
  await requireAdmin();
  const s = getSettings();
  delete (s as Record<string, string>).auth_secret;
  return (
    <div className="admin-page">
      <PageHead title="Settings" help={<>Details used all over the site: your business name, WhatsApp number (this turns on the green chat button), payment accounts that customers see at checkout, and the Google codes for Analytics and Search Console. Change them here and the site updates straight away.</>} sub="Business name, prices, payment accounts and contact details." />
      <SettingsForm s={s} />
    </div>
  );
}
