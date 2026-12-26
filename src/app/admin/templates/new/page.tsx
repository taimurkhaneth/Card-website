import { requireStaff } from "@/lib/auth";
import { listTemplates } from "@/lib/repo";
import { PageHead } from "@/components/admin/PageHead";
import { TemplateForm } from "@/components/admin/TemplateForm";

export default async function NewTemplate() {
  await requireStaff("designs");
  return (
    <div className="p-5 sm:p-8 max-w-[1400px]">
      <PageHead title="Add a design" sub="Pick a layout, set the colours and fonts, and watch the card change on the right." />
      <TemplateForm all={listTemplates()} />
    </div>
  );
}
