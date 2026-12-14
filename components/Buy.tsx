"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { lei, type Product } from "@/lib/data";
import { useStore } from "./Store";

export default function Buy({ product: p, vehicle, title, category }: { product: Product; vehicle: string; title: string; category: string }) {
  const { add, toggleFav, favs } = useStore();
  const [n, setN] = useState(p.qty);
  const [added, setAdded] = useState(false);
  const fav = favs.some((f) => f.id === p.id);
  const set = (x: number) => { setN(Math.max(1, x)); setAdded(false); };
  const specs = [["Categorie", category], ["Poziție", p.side ? (p.side === "fata" ? "Față" : "Spate") : "—"], ["Vehicul compatibil", vehicle], ["Unitate de vânzare", p.unit]];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="relative aspect-[4/3] self-start overflow-hidden rounded-2xl border border-line">
        <Image src={p.image} alt={title} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-contain p-8" />
      </div>
      <div className="space-y-4">
        <div>
          <h1 className="title">{title}</h1>
          <p className="text-muted">Pentru {vehicle}</p>
        </div>
        <p className="text-3xl font-bold tabular-nums">{lei(p.price)} <span className="text-sm font-normal text-muted">/ {p.unit}</span></p>
        {p.note && <p className="rounded-xl bg-soft p-3 text-sm">{p.note}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => set(n - 1)} className="square border border-line" aria-label="Scade cantitatea"><Minus className="size-4" /></button>
          <span className="w-8 text-center font-bold" aria-live="polite">{n}</span>
          <button onClick={() => set(n + 1)} className="square border border-line" aria-label="Crește cantitatea"><Plus className="size-4" /></button>
          <button onClick={() => { add({ ...p, qty: n }, vehicle); setAdded(true); }} className="btn min-w-48 flex-1">Adaugă în coș</button>
          <button onClick={() => toggleFav(p, vehicle)} aria-pressed={fav} aria-label="Favorite" className="square border border-line">
            <Heart className={`size-5 ${fav ? "fill-brand text-brand" : ""}`} />
          </button>
        </div>
        {p.category === "placute" && n < p.qty && <p role="alert" className="text-sm font-semibold text-brand">Puntea necesită {p.qty} seturi.</p>}
        {added && <p role="status" className="text-sm">Produs adăugat. <Link href="/cos" className="font-bold underline">Vezi coșul</Link></p>}
        <table className="w-full text-sm">
          <tbody>
            {specs.map(([k, v]) => (
              <tr key={k} className="border-b border-line"><th scope="row" className="py-2 pr-4 text-left font-normal text-muted">{k}</th><td className="py-2 font-semibold">{v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
