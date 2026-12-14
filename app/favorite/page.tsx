"use client";
import Link from "next/link";
import ProductRow from "@/components/ProductCard";
import { useStore } from "@/components/Store";

export default function Favorites() {
  const { favs, ready } = useStore();
  if (!ready) return null;
  return (
    <div className="space-y-5">
      <h1 className="title">Piese favorite</h1>
      {!favs.length ? (
        <div className="sheet pt-4">
          <p className="mb-4">Nu ai salvat încă nicio piesă.</p>
          <Link href="/" className="btn">Alege un vehicul</Link>
        </div>
      ) : (
        <ul className="cards">
          {favs.map((p) => (
            <li key={p.id} className="pt-3">
              <p className="text-xs text-muted">{p.vehicle}{p.side && ` · ${p.side === "fata" ? "Față" : "Spate"}`}</p>
              <ProductRow p={p} vehicle={p.vehicle} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
