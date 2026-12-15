"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TYPES, VEHICLES, type Vehicle } from "@/lib/data";
import { vehiclePath } from "@/lib/routes";

const STEPS = [
  { key: "type", label: "Tip" },
  { key: "brand", label: "Marcă" },
  { key: "model", label: "Model" },
  { key: "year", label: "An și cilindree" },
] as const;
const value = (v: Vehicle, key: (typeof STEPS)[number]["key"]) => (key === "year" ? `${v.year} · ${v.cc} cm³` : v[key]);

/** Four dependent lists; completing the last one opens that vehicle's own page. */
export default function Finder() {
  const router = useRouter();
  const [sel, setSel] = useState<string[]>([]);
  const matching = (upTo: number) => VEHICLES.filter((v) => STEPS.slice(0, upTo).every((s, i) => value(v, s.key) === sel[i]));
  const choose = (i: number, v: string) => {
    const next = [...sel.slice(0, i), v];
    setSel(next);
    if (i === STEPS.length - 1 && v) {
      const found = VEHICLES.find((x) => STEPS.every((s, j) => value(x, s.key) === next[j]));
      if (found) router.push(vehiclePath(found));
    }
  };

  return (
    <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
      {STEPS.map((s, i) => {
        const enabled = i === 0 || Boolean(sel[i - 1]);
        const options = enabled ? [...new Set(matching(i).map((v) => value(v, s.key)))] : [];
        return (
          <label key={s.key} className="block">
            <span className="mb-1 block font-display text-lg font-semibold ">{i + 1}. {s.label}</span>
            <select value={sel[i] ?? ""} disabled={!enabled} onChange={(e) => choose(i, e.target.value)}
              className="h-14 w-full rounded-xl border-0 bg-white px-3 text-base font-semibold text-ink disabled:bg-white/60">
              <option value="">Alege</option>
              {options.map((o) => <option key={o} value={o}>{s.key === "type" ? TYPES.find((t) => t.id === o)!.label : o}</option>)}
            </select>
          </label>
        );
      })}
    </form>
  );
}
