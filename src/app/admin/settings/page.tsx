import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/repo";
import { PageHead } from "@/components/admin/PageHead";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function Settings() {
  await requireAdmin();
  const s = getSettings();
  delete (s as Record<string, string>).auth_secret;
  return (
    <div className="p-5 sm:p-8 max-w-[1000px]">
      <PageHead title="Settings" sub="Business name, prices, payment accounts and contact details." />
      <SettingsForm s={s} />
    </div>
  );
}
