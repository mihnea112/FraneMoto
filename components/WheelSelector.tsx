"use client";
import Image from "next/image";
import { useState } from "react";
import { productsFor, vehicleName, type Vehicle } from "@/lib/data";
import { vehiclePhoto, type Spot } from "@/lib/photos";
import ProductRow from "./ProductCard";

const SPOTS: { id: Spot; label: string; name: string }[] = [
  { id: "spate", label: "Spate", name: "Frână spate" },
  { id: "ambreiaj", label: "Ambreiaj", name: "Ambreiaj" },
  { id: "fata", label: "Față", name: "Frână față" },
];
const GROUPS = [{ id: "placute", label: "Plăcuțe" }, { id: "discuri", label: "Discuri" }] as const;

/** Picture of the vehicle with clickable wheels and clutch. `children` shows while nothing is picked. */
export default function WheelSelector({ vehicle, children }: { vehicle: Vehicle; children?: React.ReactNode }) {
  const [side, setSide] = useState<Spot | null>(null);
  const photo = vehiclePhoto(vehicle);
  const [w, h] = photo.size;
  const name = vehicleName(vehicle);
  const products = productsFor(vehicle);
  const picked = SPOTS.find((s) => s.id === side);
  const toggle = (id: Spot) => setSide(side === id ? null : id);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 xl:gap-12">
      {/* the box keeps the photo's own shape, so the spots stay on the wheels */}
      <figure className="mx-auto w-full lg:sticky lg:top-24" style={{ maxWidth: `${(75 * w) / h}vh` }}>
        <div className="relative overflow-hidden rounded-2xl bg-soft" style={{ aspectRatio: `${w} / ${h}` }}>
          <Image src={photo.src} alt={photo.generic ? "Imagine ilustrativă" : name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          {SPOTS.map(({ id, label, name: spotName }) => (
            <button key={id} onClick={() => toggle(id)} aria-pressed={side === id} aria-label={spotName}
              style={{ left: `${photo.wheels[id][0]}%`, top: `${photo.wheels[id][1]}%` }}
              className={`absolute grid aspect-square w-[15%] min-w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 transition-colors ${side === id ? "border-brand bg-brand/30" : "border-white bg-black/10 hover:border-brand"}`}>
              <span className={`rounded-full px-2 py-0.5 text-xs font-bold text-white sm:text-sm ${side === id ? "bg-brand" : "bg-ink"}`}>{label}</span>
            </button>
          ))}
        </div>
        <figcaption className="pt-1 text-xs text-muted">
          Apasă pe o roată pentru plăcuțe și discuri sau pe motor pentru ambreiaj.
          {photo.generic && ` Imagine ilustrativă, nu este ${vehicle.brand} ${vehicle.model}.`}
          {photo.credit && (
            <span className="block">
              Foto: <a href={photo.credit.source} target="_blank" rel="noreferrer" className="underline">{photo.credit.author}</a>,{" "}
              <a href={photo.credit.licenseUrl || photo.credit.source} target="_blank" rel="noreferrer" className="underline">{photo.credit.license}</a> (Wikimedia Commons; poate fi decupată)
            </span>
          )}
        </figcaption>
      </figure>

      {picked ? (
        <section key={picked.id} aria-live="polite" className="arrive min-w-0 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="title">{picked.name}</h2>
            <button onClick={() => setSide(null)} className="min-h-11 text-sm underline">Închide selecția</button>
          </div>
          {side === "ambreiaj" ? (
            <div className="cards">
              {products.filter((p) => p.category === "ambreiaje").map((p) => <ProductRow key={p.id} p={p} vehicle={name} />)}
            </div>
          ) : (
            <div className="space-y-6">
              {GROUPS.map((g) => (
                <div key={g.id} className="sheet pt-3">
                  <h3 className="head">{g.label} · {picked.label}</h3>
                  <div className="cards">{products.filter((p) => p.category === g.id && p.side === side).map((p) => <ProductRow key={p.id} p={p} vehicle={name} />)}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : <div className="min-w-0">{children}</div>}
    </div>
  );
}
