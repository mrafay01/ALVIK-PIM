import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { Card } from "@/components/ui/Card";
import { getSessionRole } from "@/lib/authz";
import { hasFullAccess } from "@/lib/enums";
import { getRecordRequirements } from "@/lib/recordRequirementsServer";
import { RequirementsForm } from "./RequirementsForm";

export default async function RecordRequirementsPage() {
  if (!hasFullAccess(await getSessionRole())) redirect("/unauthorized");
  const requirements = await getRecordRequirements();

  return (
    <AppShell activeHref="/admin/record-requirements" eyebrow="Administration" title="Record requirements">
      <p className="text-ink-soft max-w-[68ch] mb-6 text-[0.92rem]">
        Choose what an item needs before it counts as <strong>complete</strong> and can be submitted to the Catalog.
        Pick what fits what you sell: a lamp has no model photos, a T-shirt may not need a material.
      </p>

      <Card className="mb-6 max-w-[760px]">
        <h2 className="text-[0.95rem] mb-1">Always required</h2>
        <p className="m-0 mb-3 text-[0.85rem] text-ink-faint">These are the same for every store.</p>
        <ul className="m-0 pl-5 text-[0.9rem] text-ink-soft leading-relaxed">
          <li>A permanent SKU (item number)</li>
          <li>A category</li>
          <li>A price (MSRP)</li>
          <li>A main image</li>
        </ul>
      </Card>

      <Card className="max-w-[760px]">
        <h2 className="text-[0.95rem] mb-3.5">Required for your store</h2>
        <RequirementsForm initial={requirements} />
      </Card>
    </AppShell>
  );
}
