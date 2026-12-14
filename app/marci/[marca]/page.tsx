import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, LinkGrid } from "@/components/Pages";
import { TYPES, VEHICLES } from "@/lib/data";
import { TYPE_SLUG, slug } from "@/lib/routes";

type Props = { params: Promise<{ marca: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...new Set(VEHICLES.map((v) => slug(v.brand)))].map((marca) => ({ marca }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { marca } = await params;
  const brand = VEHICLES.find((v) => slug(v.brand) === marca)?.brand;
  return { title: `Piese de frână și ambreiaj ${brand}`, description: `Plăcuțe, discuri, furtunuri și ambreiaje pentru modelele ${brand}.`, alternates: { canonical: `/marci/${marca}` } };
}

export default async function Page({ params }: Props) {
  const { marca } = await params;
  const list = VEHICLES.filter((v) => slug(v.brand) === marca);
  if (!list.length) notFound();
  const models = [...new Map(list.map((v) => [`${v.type}/${v.model}`, v])).values()];
  return (
    <div className="space-y-6">
      <Crumbs items={[[list[0].brand]]} />
      <h1 className="title">Piese {list[0].brand}</h1>
      <LinkGrid items={models.map((v) => ({ href: `/vehicule/${TYPE_SLUG[v.type]}/${marca}/${slug(v.model)}`, label: v.model, note: TYPES.find((t) => t.id === v.type)!.label }))} />
    </div>
  );
}
