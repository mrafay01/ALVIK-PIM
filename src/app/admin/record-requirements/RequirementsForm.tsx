"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ErrorText } from "@/components/ui/Field";
import { useRefreshAfterSave } from "@/lib/hooks/useRefreshAfterSave";
import type { RecordRequirements } from "@/lib/recordRequirements";

const OPTIONS: { key: keyof RecordRequirements; label: string; hint: string }[] = [
  { key: "material", label: "Material", hint: "The primary material, for example cotton, oak or 925 silver." },
  { key: "sideImages", label: "Side images", hint: "At least one extra angle or close-up of the product." },
  { key: "modelImages", label: "Model / in-use images", hint: "At least one picture of the product worn, held or in a room." },
];

export function RequirementsForm({ initial }: { initial: RecordRequirements }) {
  const [values, setValues] = useState<RecordRequirements>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const { refresh, refreshing } = useRefreshAfterSave();
  const dirty = OPTIONS.some((o) => values[o.key] !== initial[o.key]);

  async function save() {
    setBusy(true);
    setError(null);
    setSaved(null);
    try {
      const res = await fetch("/api/admin/record-requirements", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Couldn't save the requirements.");
        return;
      }
      setSaved(`Saved. ${Number(data.itemsChecked ?? 0).toLocaleString()} items were checked against the new rule.`);
      refresh();
    } catch {
      setError("Couldn't reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {OPTIONS.map((o) => (
          <li key={o.key}>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={values[o.key]}
                onChange={(e) => setValues((v) => ({ ...v, [o.key]: e.target.checked }))}
                className="mt-1 h-4 w-4 accent-[var(--brand-fill)]"
              />
              <span>
                <span className="block font-display text-[0.92rem] font-semibold text-ink">{o.label}</span>
                <span className="block text-[0.82rem] text-ink-faint">{o.hint}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p className="m-0 text-[0.82rem] text-ink-faint">
        Saving re-checks every item straight away, so the Complete and Incomplete counts change to match.
      </p>
      <div className="flex items-center gap-3">
        <Button variant="primary" onClick={save} loading={busy || refreshing} disabled={!dirty}>
          Save requirements
        </Button>
        {saved && <span className="text-[0.84rem] text-ink-soft">{saved}</span>}
      </div>
      <ErrorText>{error}</ErrorText>
    </div>
  );
}
