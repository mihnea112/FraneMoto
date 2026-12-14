"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, Search, ShoppingCart } from "lucide-react";
import { CATEGORIES, VEHICLES, vehicleName } from "@/lib/data";
import { vehiclePath } from "@/lib/routes";
import { useStore } from "./Store";

const norm = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function SearchBox() {
  const [q, setQ] = useState("");
  const router = useRouter();
  const words = norm(q).split(/\s+/).filter(Boolean);
  const match = (s: string) => words.every((w) => norm(s).includes(w));
  const cats = words.length ? CATEGORIES.filter((c) => match(c.label)) : [];
  const vehicles = words.length ? VEHICLES.filter((v) => match(vehicleName(v))).slice(0, 6) : [];

  const pick = (v: (typeof VEHICLES)[number]) => {
    setQ("");
    router.push(vehiclePath(v));
  };

  return (
    <div className="relative" onKeyDown={(e) => e.key === "Escape" && setQ("")}>
      <label htmlFor="q" className="sr-only">Caută</label>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
      <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off"
        placeholder="Caută model sau categorie..."
        className="h-12 w-full rounded-full border-2 border-ink bg-[#e4e4e4] pl-12 pr-5 text-base placeholder:text-[#454545]" />
      {words.length > 0 && (
        <ul className="absolute inset-x-0 top-14 z-40 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_32px_-8px_rgb(21_24_26/0.25)]">
          {cats.map((c) => (
            <li key={c.id}>
              <Link href={`/piese/${c.id}`} onClick={() => setQ("")} className="block px-4 py-3 hover:bg-soft">
                Categoria <b>{c.label}</b>
              </Link>
            </li>
          ))}
          {vehicles.map((v) => (
            <li key={vehicleName(v)}>
              <button onClick={() => pick(v)} className="w-full px-4 py-3 text-left hover:bg-soft">{vehicleName(v)}</button>
            </li>
          ))}
          {!cats.length && !vehicles.length && <li className="px-4 py-3 text-muted">Niciun rezultat pentru „{q}”.</li>}
        </ul>
      )}
    </div>
  );
}

export default function Header() {
  const { cart, favs } = useStore();
  const count = cart.reduce((n, c) => n + c.count, 0);
  const icon = "relative square";
  const badge = "absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white";
  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2 py-3">
        <Link href="/" aria-label="FraneMoto — pagina principală" className="shrink-0">
          <Image src="/img/logo.png" alt="FraneMoto" width={918} height={281} priority className="h-10 w-auto md:h-14" />
        </Link>
        <div className="order-3 w-full md:order-none md:w-auto md:flex-1"><SearchBox /></div>
        <nav className="ml-auto flex gap-1">
          <Link href="/favorite" className={icon} aria-label={`Favorite (${favs.length})`}>
            <Heart className="size-6" />
            {favs.length > 0 && <span className={badge}>{favs.length}</span>}
          </Link>
          <Link href="/cos" className={icon} aria-label={`Coș (${count} articole)`}>
            <ShoppingCart className="size-6" />
            <span className={badge}>{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
