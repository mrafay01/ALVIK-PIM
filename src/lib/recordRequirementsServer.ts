import { unstable_cache, revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import AppSetting from "@/models/AppSetting";
import { normalizeRequirements, type RecordRequirements } from "@/lib/recordRequirements";

const TAG = "record-requirements";
export const REQUIREMENTS_KEY = "recordRequirements";

// Read on almost every item save and on the Catalog page, so it is cached for
// a short time; saving the setting refreshes it straight away.
export const getRecordRequirements = unstable_cache(
  async (): Promise<RecordRequirements> => {
    await connectDB();
    const doc = await AppSetting.findOne({ key: REQUIREMENTS_KEY }).select("value").lean();
    return normalizeRequirements(doc?.value);
  },
  [TAG, "v1"],
  { revalidate: 60, tags: [TAG] }
);

export function refreshRecordRequirements(): void {
  revalidateTag(TAG);
}
