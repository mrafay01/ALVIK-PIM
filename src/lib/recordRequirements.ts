// Which details an item must have before it counts as a "complete record" (and
// can be submitted to the Catalog). A few are the same for every store and are
// always required: a SKU, a category, a price and a main image. The rest depend
// on what you sell, so an administrator can switch them on or off in
// Settings → Record requirements.
//
// Client-safe: no server imports. The server-side loader is in
// recordRequirementsServer.ts.

export type RecordRequirements = {
  /** The primary material (the field labelled "Material"; stored as specs.metal). */
  material: boolean;
  /** At least one side / detail image. */
  sideImages: boolean;
  /** At least one model / in-use image. */
  modelImages: boolean;
};

export const DEFAULT_REQUIREMENTS: RecordRequirements = { material: true, sideImages: true, modelImages: true };

export const REQUIREMENT_KEYS = ["material", "sideImages", "modelImages"] as const;

// Anything that is not an explicit `false` keeps the default (on), so a missing
// or damaged setting never silently turns a requirement off.
export function normalizeRequirements(raw: unknown): RecordRequirements {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    material: r.material !== false,
    sideImages: r.sideImages !== false,
    modelImages: r.modelImages !== false,
  };
}

// The same rule as checkMasterRecordComplete (lib/masterRecordComplete.ts), as a
// MongoDB aggregation expression, so a change to the requirements can re-score
// every item in one database update. recordRequirements.test.ts keeps the two
// in step; a read-only comparison against real data was also run when it was
// written.
export function completenessExpression(req: RecordRequirements): Record<string, unknown> {
  const hasText = (path: string) => ({
    $gt: [{ $strLenCP: { $toString: { $ifNull: [path, ""] } } }, 0],
  });
  const flag = (path: string) => ({ $eq: [path, true] });
  const conditions: Record<string, unknown>[] = [
    hasText("$itemNumber"),
    hasText("$category"),
    {
      $let: {
        vars: { last: { $arrayElemAt: [{ $ifNull: ["$pricingHistory", []] }, -1] } },
        in: { $gt: [{ $ifNull: ["$$last.msrp", 0] }, 0] },
      },
    },
    flag("$imageCompleteness.main"),
  ];
  if (req.material) conditions.push(hasText("$specs.metal"));
  if (req.sideImages) conditions.push(flag("$imageCompleteness.sides"));
  if (req.modelImages) conditions.push(flag("$imageCompleteness.models"));
  return { $and: conditions };
}
