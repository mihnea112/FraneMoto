import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Resume } from "@/components/LastVehicle";
import { Crumbs, LinkGrid } from "@/components/Pages";
import { CATEGORIES, VEHICLES, vehicleName } from "@/lib/data";
import { categoryPath } from "@/lib/routes";

type Props = { params: Promise<{ categorie: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ categorie: c.id }));
const find = async (params: Props["params"]) => {
  const { categorie } = await params;
  return CATEGORIES.find((c) => c.id === categorie);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find(params);
  return c ? { title: `${c.label} moto, scooter, ATV și SXS`, description: `${c.label}: alege modelul tău și vezi piesele compatibile.`, alternates: { canonical: `/piese/${c.id}` } } : {};
}

export default async function Page({ params }: Props) {
  const c = await find(params);
  if (!c) notFound();
  const brands = [...new Set(VEHICLES.map((v) => v.brand))];
  return (
    <div className="space-y-6">
      <Crumbs items={[[c.label]]} />
      <header>
        <h1 className="title">{c.label}</h1>
        <p className="text-muted">Alege vehiculul tău.</p>
      </header>
      <Resume category={c.id} />
      {brands.map((b) => (
        <section key={b}>
          <h2 className="head">{c.label} {b}</h2>
          <LinkGrid items={VEHICLES.filter((v) => v.brand === b).map((v) => ({ href: categoryPath(v, c.id), label: vehicleName(v).replace(`${b} `, "") }))} />
        </section>
      ))}
    </div>
  );
}
