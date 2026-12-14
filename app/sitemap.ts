import type { MetadataRoute } from "next";
import { CATEGORIES, VEHICLES } from "@/lib/data";
import { INFO } from "@/lib/info";
import { allVehiclePaths, slug } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...CATEGORIES.map((c) => `/piese/${c.id}`),
    ...[...new Set(VEHICLES.map((v) => slug(v.brand)))].map((b) => `/marci/${b}`),
    ...allVehiclePaths().map((p) => `/vehicule/${p}`),
    ...INFO.map((i) => `/info/${i.slug}`),
  ].map((path) => ({ url: SITE_URL + path }));
}
