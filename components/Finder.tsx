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

/** Four dependent lists; the button opens that vehicle's own page. */
export default function Finder() {
  const router = useRouter();
  const [sel, setSel] = useState<string[]>([]);
  const matching = (upTo: number) => VEHICLES.filter((v) => STEPS.slice(0, upTo).every((s, i) => value(v, s.key) === sel[i]));
  const found = sel.filter(Boolean).length === STEPS.length ? matching(STEPS.length)[0] : undefined;

  return (
    <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-end"
      onSubmit={(e) => { e.preventDefault(); if (found) router.push(vehiclePath(found)); }}>
      {STEPS.map((s, i) => {
        const enabled = i === 0 || Boolean(sel[i - 1]);
        const options = enabled ? [...new Set(matching(i).map((v) => value(v, s.key)))] : [];
        return (
          <label key={s.key} className="block">
            <span className="mb-1 block font-display text-lg font-semibold ">{i + 1}. {s.label}</span>
            <select value={sel[i] ?? ""} disabled={!enabled} onChange={(e) => setSel([...sel.slice(0, i), e.target.value])}
              className="h-14 w-full rounded-xl border-0 bg-white px-3 text-base font-semibold text-ink disabled:bg-white/60">
              <option value="">Alege</option>
              {options.map((o) => <option key={o} value={o}>{s.key === "type" ? TYPES.find((t) => t.id === o)!.label : o}</option>)}
            </select>
          </label>
        );
      })}
      <button type="submit" disabled={!found} className="btn h-14 px-8 hover:bg-white hover:text-ink disabled:opacity-60 disabled:hover:bg-ink disabled:hover:text-white">
        Vezi piesele
      </button>
    </form>
  );
}
