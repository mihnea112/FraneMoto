"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Heart, Plus } from "lucide-react";
import { CATEGORIES, lei, type Product } from "@/lib/data";
import { productHref } from "@/lib/routes";
import { useStore } from "./Store";

/** One product tile inside a `.cards` grid. `full` adds category and side to the name. */
export default function ProductCard({ p, vehicle, full }: { p: Product; vehicle: string; full?: boolean }) {
  const { add, toggleFav, favs } = useStore();
  const [done, setDone] = useState(false);
  const fav = favs.some((f) => f.id === p.id);
  const prefix = full ? `${CATEGORIES.find((c) => c.id === p.category)!.label}${p.side ? (p.side === "fata" ? " față" : " spate") : ""}: ` : "";
  return (
    <article className="relative flex flex-col bg-white p-4">
      <button onClick={() => toggleFav(p, vehicle)} aria-pressed={fav} aria-label={`Favorite: ${p.name}`} className="square absolute right-2 top-2 z-10">
        <Heart className={`size-5 ${fav ? "fill-brand text-brand" : ""}`} />
      </button>
      <Link href={productHref(p)} tabIndex={-1} aria-hidden className="relative mx-6 mb-3 block h-36">
        <Image src={p.image} alt="" fill sizes="300px" className="object-contain" />
      </Link>
      <h3 className="font-display text-2xl font-bold leading-tight"><Link href={productHref(p)} className="hover:text-brand">{prefix}{p.name}</Link></h3>
      <p className="mb-3 text-sm text-muted">
        Preț per {p.unit}
        {p.category === "placute" && (p.qty > 1 ? <b className="text-brand"> · necesare {p.qty} seturi</b> : " · necesar 1 set")}
      </p>
      <div className="mt-auto flex items-center justify-between gap-2">
        <p className="whitespace-nowrap font-display text-3xl font-bold tabular-nums">{lei(p.price)}</p>
        <button onClick={() => { add(p, vehicle); setDone(true); setTimeout(() => setDone(false), 1500); }}
          aria-label={p.qty > 1 ? `Adaugă ${p.qty} seturi ${p.name}` : `Adaugă ${p.name}`} className="btn min-w-24 px-3">
          {done ? <Check className="size-4" /> : <Plus className="size-4" />}
          <span aria-live="polite">{p.qty > 1 ? `${p.qty} seturi` : "Coș"}</span>
        </button>
      </div>
    </article>
  );
}
