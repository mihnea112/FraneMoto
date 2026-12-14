import { CATEGORIES, TYPES, VEHICLES, productsFor, type CategoryId, type Product, type TypeId, type Vehicle } from "./data";

export const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const TYPE_SLUG: Record<TypeId, string> = { moto: "motocicleta", scooter: "scooter", atv: "atv", sxs: "sxs" };
const version = (v: Vehicle) => `${v.year}-${v.cc}cmc`;

export const vehiclePath = (v: Vehicle) => `/vehicule/${TYPE_SLUG[v.type]}/${slug(v.brand)}/${slug(v.model)}/${version(v)}`;

/** product id is "type|brand|model|year|cc:category:rest" */
export function productHref(p: Product) {
  const [key, category, ...rest] = p.id.split(":");
  const [type, brand, model, year, cc] = key.split("|");
  return `${vehiclePath({ type: type as TypeId, brand, model, year, cc, front: 1 })}/${category}/${rest.join("-")}`;
}

/** What a /vehicule/... address points to; undefined means 404 */
export function resolve(path: string[]) {
  const [t, b, m, ver, c, item, extra] = path;
  if (extra) return;
  const type = TYPES.find((x) => TYPE_SLUG[x.id] === t);
  if (!type) return;
  const list = VEHICLES.filter((v) => v.type === type.id && (!b || slug(v.brand) === b) && (!m || slug(v.model) === m) && (!ver || version(v) === ver));
  if (!list.length) return;
  const vehicle = ver ? list[0] : undefined;
  const category = c ? CATEGORIES.find((x) => x.id === c) : undefined;
  if (c && !category) return;
  const product = item && vehicle ? productsFor(vehicle).find((p) => productHref(p) === `${vehiclePath(vehicle)}/${c}/${item}`) : undefined;
  if (item && !product) return;
  return { type, list, brand: b ? list[0].brand : undefined, model: m ? list[0].model : undefined, vehicle, category, product };
}

export function allVehiclePaths(): string[] {
  const paths = new Set<string>();
  for (const v of VEHICLES) {
    const full = vehiclePath(v).slice("/vehicule/".length).split("/");
    full.forEach((_, i) => paths.add(full.slice(0, i + 1).join("/")));
    for (const c of CATEGORIES) paths.add(`${full.join("/")}/${c.id}`);
    for (const p of productsFor(v)) paths.add(productHref(p).slice("/vehicule/".length));
  }
  return [...paths];
}

export const categoryPath = (v: Vehicle, c: CategoryId) => `${vehiclePath(v)}/${c}`;
