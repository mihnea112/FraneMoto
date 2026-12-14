import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Finder from "@/components/Finder";
import { Resume } from "@/components/LastVehicle";
import VehicleIcon from "@/components/VehicleIcon";
import { CATEGORIES, TYPES, VEHICLES } from "@/lib/data";
import { TYPE_SLUG, slug } from "@/lib/routes";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const BRANDS = [...new Set(VEHICLES.map((v) => v.brand))];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="-mx-4 -mt-6 rounded-b-[2rem] bg-brand px-4 py-10 text-white md:-mx-8 md:px-8 lg:-mt-8 lg:py-16 xl:-mx-12 xl:px-12">
        <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl xl:text-7xl">Frână și ambreiaj<br />pentru ce conduci</h1>
        <p className="mb-8 mt-3 text-lg">Motociclete, scootere, ATV și SXS. Alege modelul și vezi doar piesele compatibile.</p>
        <Finder />
      </section>

      <Resume />

      <section>
        <h2 className="head">Categorii</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <li key={c.id} className="overflow-hidden rounded-2xl border border-line">
              <Link href={`/piese/${c.id}`} className="group block p-4">
                <span className="relative block h-36">
                  <Image src={`/img/cat-${c.id}.webp`} alt="" fill sizes="(min-width:640px) 25vw, 100vw" className="object-contain" />
                </span>
                <span className="mt-3 block font-display text-2xl font-bold group-hover:text-brand">{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="head">Tip de vehicul</h2>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {TYPES.map((t) => (
            <li key={t.id}>
              <Link href={`/vehicule/${TYPE_SLUG[t.id]}`} className="choice flex items-center justify-between py-3">
                {t.label}
                <VehicleIcon type={t.id} className="h-9 w-14" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="head">Mărci</h2>
        <ul className="sheet grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-5">
          {BRANDS.map((b) => (
            <li key={b} className="border-b border-line">
              <Link href={`/marci/${slug(b)}`} className="block py-3 font-display text-2xl font-semibold hover:text-brand">{b}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
