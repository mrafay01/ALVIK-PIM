import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { getSessionRole, roleCan } from "@/lib/authz";
import { loadFieldSuggestions } from "@/lib/catalog/facets";
import { NewCatalogItemForm } from "./NewCatalogItemForm";

export default async function NewCatalogItemPage() {
  const role = await getSessionRole();
  if (!roleCan(role, ["catalog_manager"])) redirect("/unauthorized");

  const suggestions = await loadFieldSuggestions();

  return (
    <AppShell
      activeHref="/catalog/new"
      backHref="/catalog"
      backLabel="Catalog"
      eyebrow="Finalized database"
      title="New Catalog Item"
    >
      <p className="text-ink-soft max-w-[68ch] mb-6 text-[0.92rem]">
        Add a product and any variations.
      </p>
      <NewCatalogItemForm suggestions={suggestions} />
    </AppShell>
  );
}
