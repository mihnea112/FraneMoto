"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/Store";
import { lei } from "@/lib/data";

const FIELDS = [
  { id: "name", label: "Nume și prenume", auto: "name", type: "text" },
  { id: "phone", label: "Telefon", auto: "tel", type: "tel" },
  { id: "email", label: "E-mail", auto: "email", type: "email" },
  { id: "address", label: "Adresă (stradă, număr)", auto: "street-address", type: "text" },
  { id: "city", label: "Localitate", auto: "address-level2", type: "text" },
  { id: "county", label: "Județ", auto: "address-level1", type: "text" },
];

export default function Checkout() {
  const { cart, ready, clearCart } = useStore();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState<number>();
  const total = cart.reduce((n, c) => n + c.price * c.count, 0);
  if (!ready) return null;
  if (orderId)
    return <div role="status" className="max-w-xl space-y-3 sheet pt-4"><h1 className="title">Comanda #{orderId} a fost înregistrată</h1><p>Îți mulțumim.</p><Link href="/" className="btn">Înapoi la magazin</Link></div>;
  if (!cart.length)
    return <div className="sheet pt-4"><p className="mb-4">Coșul este gol.</p><Link href="/" className="btn">Alege un vehicul</Link></div>;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/comenzi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: Object.fromEntries(FIELDS.map((f) => [f.id, data.get(f.id)])),
          payment: data.get("pay"),
          items: cart.map((c) => ({ id: c.id, count: c.count })),
        }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      setOrderId(body.id);
      clearCart();
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Comanda nu a putut fi trimisă. Încearcă din nou.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_26rem]">
      <div className="space-y-6">
        <h1 className="title">Finalizare comandă</h1>
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="head mb-3 w-full">Date de livrare</legend>
          {FIELDS.map((f) => (
            <label key={f.id} className={f.id === "address" ? "sm:col-span-2" : ""}>
              <span className="mb-1 block text-sm font-semibold">{f.label}</span>
              <input name={f.id} type={f.type} autoComplete={f.auto} required className="h-12 w-full rounded-xl border border-line px-3 text-base" />
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend className="head mb-3 w-full">Plată</legend>
          {["Ramburs la livrare", "Transfer bancar"].map((m, i) => (
            <label key={m} className="flex min-h-11 cursor-pointer items-center gap-3"><input type="radio" name="pay" value={m} defaultChecked={!i} className="size-4 accent-ink" />{m}</label>
          ))}
        </fieldset>
      </div>
      <aside className="sheet pt-3">
        <h2 className="head">Sumar</h2>
        <ul>
          {cart.map((c) => (
            <li key={c.id} className="flex justify-between gap-3 border-b border-line py-2 text-sm">
              <span>{c.count} × {c.name}{c.side && ` · ${c.side === "fata" ? "Față" : "Spate"}`}<br /><span className="text-muted">{c.vehicle}</span></span>
              <span className="whitespace-nowrap font-semibold">{lei(c.price * c.count)}</span>
            </li>
          ))}
        </ul>
        <p className="flex justify-between py-3 text-lg font-bold"><span>Total produse</span><span>{lei(total)}</span></p>
        <p className="mb-3 text-sm text-muted">Transportul nu este inclus.</p>
        <button disabled={sending} className="btn w-full disabled:opacity-50">{sending ? "Se trimite..." : "Trimite comanda"}</button>
        {error && <p role="alert" className="mt-3 rounded-xl bg-soft p-3 text-sm">{error}</p>}
      </aside>
    </form>
  );
}
