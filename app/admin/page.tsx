import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { lei } from "@/lib/data";
import { STATUSES } from "@/lib/order-types";
import { readOrders } from "@/lib/orders";
import { changeStatus } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin — comenzi", robots: { index: false } };

export default async function Admin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  if (!isAdmin((await headers()).get("authorization"))) notFound();
  const { status } = await searchParams;
  const all = (await readOrders()).reverse();
  const orders = status ? all.filter((o) => o.status === status) : all;
  const tab = (on: boolean) => `flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${on ? "bg-ink text-white" : "bg-soft"}`;

  return (
    <div className="space-y-5">
      <h1 className="title">Comenzi</h1>
      <nav aria-label="Filtru status" className="flex flex-wrap gap-2">
        <Link href="/admin" className={tab(!status)}>Toate ({all.length})</Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin?status=${encodeURIComponent(s)}`} className={tab(status === s)}>{s} ({all.filter((o) => o.status === s).length})</Link>
        ))}
      </nav>
      {!orders.length && <p className="sheet pt-4">Nu există comenzi aici.</p>}
      {orders.map((o) => (
        <article key={o.id} className="overflow-hidden rounded-2xl bg-white">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-3">
            <h2 className="font-bold">
              Comanda #{o.id} · {lei(o.total)}
              <span className="block text-sm font-normal text-muted">{new Date(o.createdAt).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })} · {o.payment}</span>
            </h2>
            <form action={changeStatus} className="flex gap-2">
              <input type="hidden" name="id" value={o.id} />
              <select key={o.status} name="status" defaultValue={o.status} aria-label={`Status comanda ${o.id}`} className="h-11 rounded-xl border border-line px-3">
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button className="btn">Salvează</button>
            </form>
          </header>
          <div className="grid gap-4 p-3 md:grid-cols-[16rem_1fr]">
            <address className="text-sm not-italic">
              <b>{o.customer.name}</b><br />
              <a href={`tel:${o.customer.phone}`} className="underline">{o.customer.phone}</a><br />
              <a href={`mailto:${o.customer.email}`} className="break-all underline">{o.customer.email}</a><br />
              {o.customer.address}<br />{o.customer.city}, {o.customer.county}
            </address>
            <ul className="text-sm">
              {o.items.map((i, n) => (
                <li key={n} className="flex justify-between gap-3 border-b border-line py-1.5">
                  <span>{i.count} × {i.name}<span className="block text-muted">{i.vehicle}</span></span>
                  <span className="whitespace-nowrap">{lei(i.price * i.count)}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
