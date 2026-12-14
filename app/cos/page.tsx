"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/components/Store";
import { lei } from "@/lib/data";

export default function Cart() {
  const { cart, setCount, ready } = useStore();
  const total = cart.reduce((n, c) => n + c.price * c.count, 0);
  const step = "square border border-line";
  if (!ready) return null;
  return (
    <div className="space-y-5">
      <h1 className="title">Coșul tău</h1>
      {!cart.length ? (
        <div className="sheet pt-4">
          <p className="mb-4">Coșul este gol.</p>
          <Link href="/" className="btn">Alege un vehicul</Link>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {cart.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center gap-3 border-b border-line pb-3">
                <Image src={c.image} alt="" width={80} height={64} className="h-16 w-20 object-contain" />
                <div className="min-w-0 flex-1 basis-40">
                  <p className="font-bold leading-snug">{c.name}{c.side && ` · ${c.side === "fata" ? "Față" : "Spate"}`}</p>
                  <p className="text-xs text-muted">{c.vehicle}</p>
                  <p className="text-sm">{lei(c.price)} / {c.unit}</p>
                  {c.category === "placute" && c.count < c.qty && (
                    <p role="alert" className="text-xs font-semibold text-brand">Atenție: puntea necesită {c.qty} seturi.</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setCount(c.id, c.count - 1)} className={step} aria-label="Scade cantitatea"><Minus className="size-4" /></button>
                  <span className="w-6 text-center font-bold" aria-live="polite">{c.count}</span>
                  <button onClick={() => setCount(c.id, c.count + 1)} className={step} aria-label="Crește cantitatea"><Plus className="size-4" /></button>
                  <button onClick={() => setCount(c.id, 0)} className={step} aria-label={`Șterge ${c.name}`}><Trash2 className="size-4" /></button>
                </div>
                <p className="ml-auto w-28 text-right font-bold tabular-nums">{lei(c.price * c.count)}</p>
              </li>
            ))}
          </ul>
          <p className="flex justify-between px-1 pt-2 text-xl font-bold"><span>Total</span><span>{lei(total)}</span></p>
          <div className="flex flex-wrap justify-between gap-3"><Link href="/" className="inline-flex min-h-11 items-center underline">Continuă cumpărăturile</Link><Link href="/comanda" className="btn">Finalizează comanda</Link></div>
        </>
      )}
    </div>
  );
}
