import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Buy from "@/components/Buy";
import CategoryGrid from "@/components/CategoryGrid";
import { Remember } from "@/components/LastVehicle";
import { Crumbs, LinkGrid } from "@/components/Pages";
import ProductRow from "@/components/ProductCard";
import WheelSelector from "@/components/WheelSelector";
import { productsFor, vehicleName } from "@/lib/data";
import { TYPE_SLUG, allVehiclePaths, productHref, resolve, slug, vehiclePath } from "@/lib/routes";

type Props = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => allVehiclePaths().map((p) => ({ path: p.split("/") }));

const sideName = (s?: string) => (s ? (s === "fata" ? "față" : "spate") : "");

function titles(r: NonNullable<ReturnType<typeof resolve>>) {
  const name = r.vehicle ? vehicleName(r.vehicle) : [r.brand, r.model].filter(Boolean).join(" ") || r.type.label;
  if (r.product) return { h1: `${r.category!.label} ${sideName(r.product.side)} ${r.product.name}`.replace(/\s+/g, " "), name };
  if (r.category) return { h1: `${r.category.label} ${name}`, name };
  return { h1: r.brand ? `Piese ${name}` : `Piese pentru ${r.type.label}`, name };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const r = resolve(path);
  if (!r) return {};
  const { h1, name } = titles(r);
  return {
    title: r.product ? `${h1} pentru ${name}` : h1,
    description: `${r.product ? h1 : r.category?.label ?? "Plăcuțe, discuri, furtunuri și ambreiaje"} compatibile cu ${name}. Comandă online de la FraneMoto.`,
    alternates: { canonical: `/vehicule/${path.join("/")}` },
  };
}

export default async function Page({ params }: Props) {
  const { path } = await params;
  const r = resolve(path);
  if (!r) notFound();
  const { type, list, brand, model, vehicle, category, product } = r;
  const { h1, name } = titles(r);
  const base = `/vehicule/${TYPE_SLUG[type.id]}`;

  const crumbs: [string, string?][] = [[type.label, base]];
  if (brand) crumbs.push([brand, `${base}/${slug(brand)}`]);
  if (model) crumbs.push([model, `${base}/${slug(brand!)}/${slug(model)}`]);
  if (vehicle) crumbs.push([`${vehicle.year} · ${vehicle.cc} cm³`, vehiclePath(vehicle)]);
  if (category) crumbs.push([category.label, `${vehiclePath(vehicle!)}/${category.id}`]);
  if (product) crumbs.push([product.name]);
  delete crumbs[crumbs.length - 1][1]; // current page is not a link

  const heading = (sub?: string) => (
    <header>
      <h1 className="title">{h1}</h1>
      {sub && <p className="text-muted">{sub}</p>}
    </header>
  );

  if (!vehicle) {
    const unique = <T,>(a: T[], key: (x: T) => string) => [...new Map(a.map((x) => [key(x), x])).values()];
    const items = !brand
      ? unique(list, (v) => v.brand).map((v) => ({ href: `${base}/${slug(v.brand)}`, label: v.brand }))
      : !model
        ? unique(list, (v) => v.model).map((v) => ({ href: `${base}/${slug(v.brand)}/${slug(v.model)}`, label: v.model }))
        : list.map((v) => ({ href: vehiclePath(v), label: `${v.year}`, note: `${v.cc} cm³` }));
    return (
      <div className="space-y-6">
        <Crumbs items={crumbs} />
        {heading(!brand ? "Ce marcă?" : !model ? "Ce model?" : "Din ce an?")}
        <LinkGrid items={items} />
      </div>
    );
  }

  const products = productsFor(vehicle);
  const full = vehicleName(vehicle);

  if (product) {
    const related = products.filter((x) => x.category === product.category && x.side === product.side && x.id !== product.id);
    return (
      <div className="space-y-6">
        <Crumbs items={crumbs} />
        <Buy product={product} vehicle={full} title={h1} category={category!.label} />
        {related.length > 0 && (
          <section className="sheet pt-3">
            <h2 className="head">Alte variante</h2>
            <div className="cards">{related.map((x) => <ProductRow key={productHref(x)} p={x} vehicle={full} />)}</div>
          </section>
        )}
      </div>
    );
  }

  const shown = category ? products.filter((p) => p.category === category.id) : [];
  const sided = shown.some((p) => p.side);
  const rows = (items: typeof shown) => items.map((p) => <ProductRow key={p.id} p={p} vehicle={full} />);
  const content = !category ? <CategoryGrid vehicle={vehicle} /> : sided ? (
    <div className="space-y-6">
      {(["fata", "spate"] as const).map((s) => (
        <section key={s} className="sheet pt-3">
          <h2 className="head">{category.label} {sideName(s)}</h2>
          <div className="cards">{rows(shown.filter((p) => p.side === s))}</div>
        </section>
      ))}
    </div>
  ) : <div className="cards">{rows(shown)}</div>;

  return (
    <div className="space-y-6">
      <Remember path={vehiclePath(vehicle)} name={full} />
      <Crumbs items={crumbs} />
      {heading(category ? undefined : `${vehicle.year} · ${vehicle.cc} cm³. Atinge o roată sau motorul ca să vezi piesele.`)}
      {category?.id === "furtunuri" ? content : <WheelSelector key={vehiclePath(vehicle) + (category?.id ?? "")} vehicle={vehicle}>{content}</WheelSelector>}
    </div>
  );
}
