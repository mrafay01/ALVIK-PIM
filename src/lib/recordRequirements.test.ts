import { checkMasterRecordComplete, isMasterRecordComplete } from "@/lib/masterRecordComplete";
import { DEFAULT_REQUIREMENTS, completenessExpression, normalizeRequirements } from "@/lib/recordRequirements";

type Item = Parameters<typeof isMasterRecordComplete>[0];

const full = {
  itemNumber: "TS1001",
  category: "T-shirts",
  specs: { metal: "Cotton" },
  pricingHistory: [{ msrp: 29 }],
  imageCompleteness: { main: true, sides: true, models: true },
} as unknown as Item;

describe("record requirements", () => {
  it("keeps today's rule when nothing is configured", () => {
    expect(isMasterRecordComplete(full)).toBe(true);
    const bare = { ...full, imageCompleteness: { main: true } } as unknown as Item;
    expect(isMasterRecordComplete(bare)).toBe(false);
    expect(checkMasterRecordComplete(bare).filter((c) => !c.ok).map((c) => c.field)).toEqual([
      "imageCompleteness.sides",
      "imageCompleteness.models",
    ]);
  });

  it("lets a store drop the optional requirements", () => {
    const noModels = { ...full, imageCompleteness: { main: true, sides: true } } as unknown as Item;
    expect(isMasterRecordComplete(noModels)).toBe(false);
    expect(isMasterRecordComplete(noModels, { ...DEFAULT_REQUIREMENTS, modelImages: false })).toBe(true);

    const noMaterial = { ...full, specs: {} } as unknown as Item;
    expect(isMasterRecordComplete(noMaterial)).toBe(false);
    expect(isMasterRecordComplete(noMaterial, { ...DEFAULT_REQUIREMENTS, material: false })).toBe(true);
  });

  it("never drops the SKU, category, price or main image", () => {
    const off = { material: false, sideImages: false, modelImages: false };
    for (const broken of [
      { itemNumber: "" },
      { category: "" },
      { pricingHistory: [] },
      { pricingHistory: [{ msrp: 0 }] },
      { imageCompleteness: { sides: true, models: true } },
    ]) {
      expect(isMasterRecordComplete({ ...full, ...broken } as unknown as Item, off)).toBe(false);
    }
    expect(isMasterRecordComplete({ ...full, specs: {}, imageCompleteness: { main: true } } as unknown as Item, off)).toBe(true);
  });

  it("only turns a requirement off for an explicit false", () => {
    expect(normalizeRequirements(undefined)).toEqual(DEFAULT_REQUIREMENTS);
    expect(normalizeRequirements({ material: "no", sideImages: 0 })).toEqual(DEFAULT_REQUIREMENTS);
    expect(normalizeRequirements({ material: false })).toEqual({ ...DEFAULT_REQUIREMENTS, material: false });
  });

  it("uses the same conditions in the database expression as in the check", () => {
    const conditions = (r: Parameters<typeof completenessExpression>[0]) =>
      (completenessExpression(r) as { $and: unknown[] }).$and.length;
    expect(conditions(DEFAULT_REQUIREMENTS)).toBe(7);
    expect(conditions({ material: false, sideImages: false, modelImages: false })).toBe(4);
    expect(checkMasterRecordComplete(full, DEFAULT_REQUIREMENTS).length).toBe(7);
    expect(checkMasterRecordComplete(full, { material: false, sideImages: false, modelImages: false }).length).toBe(4);
  });
});
