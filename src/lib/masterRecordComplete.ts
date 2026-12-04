import type { ItemDoc } from "@/models/Item";
import { DEFAULT_REQUIREMENTS, type RecordRequirements } from "@/lib/recordRequirements";

// The publish gate from FRD Step 7 — an item can't count as a complete
// master record (and can't be submitted to the catalog) until every one of
// these is true. Mirrors the field list next to
// masterRecordComplete in the blueprint's items schema.
//
// A SKU, a category, a price and a main image are always required. The
// material and the side / model images depend on the store, so they follow
// `req` (Settings → Record requirements; everything on when not given).
export type CompletionCheck = {
  field: string;
  ok: boolean;
  reason?: string;
};

type CompletionItem = Pick<ItemDoc, "itemNumber" | "category" | "specs" | "pricingHistory" | "imageCompleteness">;

export function checkMasterRecordComplete(
  item: CompletionItem,
  req: RecordRequirements = DEFAULT_REQUIREMENTS
): CompletionCheck[] {
  const latestPricing = item.pricingHistory?.[item.pricingHistory.length - 1];

  const checks: (CompletionCheck | false)[] = [
    { field: "itemNumber", ok: !!item.itemNumber, reason: "Permanent SKU not yet assigned" },
    { field: "category", ok: !!item.category, reason: "Category not set" },
    req.material && { field: "specs.metal", ok: !!item.specs?.metal, reason: "Material not set" },
    {
      field: "pricingHistory",
      ok: !!latestPricing?.msrp,
      reason: "No MSRP recorded",
    },
    {
      field: "imageCompleteness.main",
      ok: !!item.imageCompleteness?.main,
      reason: "No main image uploaded",
    },
    req.sideImages && {
      field: "imageCompleteness.sides",
      ok: !!item.imageCompleteness?.sides,
      reason: "No side images uploaded",
    },
    req.modelImages && {
      field: "imageCompleteness.models",
      ok: !!item.imageCompleteness?.models,
      reason: "No model images uploaded",
    },
  ];
  return checks.filter((c): c is CompletionCheck => c !== false);
}

export function isMasterRecordComplete(item: CompletionItem, req: RecordRequirements = DEFAULT_REQUIREMENTS): boolean {
  return checkMasterRecordComplete(item, req).every((c) => c.ok);
}
