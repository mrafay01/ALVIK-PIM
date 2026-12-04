import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { requireRole, isAuthFail, ROLE_SETS } from "@/lib/authz";
import { badRequest } from "@/lib/schemas";
import AppSetting from "@/models/AppSetting";
import Item from "@/models/Item";
import { completenessExpression } from "@/lib/recordRequirements";
import { REQUIREMENTS_KEY, refreshRecordRequirements } from "@/lib/recordRequirementsServer";
import { refreshCatalogFacets } from "@/lib/catalog/facets";

export const maxDuration = 60;

const BodySchema = z.object({
  material: z.boolean(),
  sideImages: z.boolean(),
  modelImages: z.boolean(),
});

// PUT: choose which details a complete record needs (administrators only).
// Saves the choice, then re-scores every item in one database update so the
// "complete" counts, the Incomplete tab and the dashboard match the new rule.
// Image and price data are not touched; only each item's masterRecordComplete.
export async function PUT(req: NextRequest) {
  const gate = await requireRole(ROLE_SETS.adminOnly);
  if (isAuthFail(gate)) return gate.response;

  const parsed = BodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return badRequest(parsed.error);
  const requirements = parsed.data;

  await connectDB();
  await AppSetting.updateOne(
    { key: REQUIREMENTS_KEY },
    { $set: { value: requirements, updatedBy: gate.session.user?.id } },
    { upsert: true }
  );

  // A stamp-style write: it must not change updatedAt (the Monday push
  // compares it to the last push) so timestamps are off.
  const res = await Item.updateMany(
    {},
    [{ $set: { masterRecordComplete: completenessExpression(requirements) } }],
    { timestamps: false }
  );

  refreshRecordRequirements();
  refreshCatalogFacets();
  return NextResponse.json({ requirements, itemsChecked: res.matchedCount });
}
