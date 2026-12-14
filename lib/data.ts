// DEMO DATA. The spreadsheet has no product list: replace VEHICLES and the price
// tables below with the real database. Only the R1 1999 prices come from the mockups.

export type TypeId = "moto" | "scooter" | "atv" | "sxs";
export type CategoryId = "placute" | "discuri" | "furtunuri" | "ambreiaje";
export type Side = "fata" | "spate";

export const TYPES: { id: TypeId; label: string }[] = [
  { id: "moto", label: "Motocicletă" },
  { id: "scooter", label: "Scooter" },
  { id: "atv", label: "ATV" },
  { id: "sxs", label: "SXS" },
];

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "placute", label: "Plăcuțe" },
  { id: "discuri", label: "Discuri" },
  { id: "furtunuri", label: "Furtunuri și lichid" },
  { id: "ambreiaje", label: "Ambreiaje" },
];

export type Vehicle = {
  type: TypeId; brand: string; model: string; year: string; cc: string;
  /** number of front calipers = pad sets needed for the front axle */
  front: 1 | 2;
};

const v = (type: TypeId, brand: string, model: string, years: number[], cc: number, front: 1 | 2): Vehicle[] =>
  years.map((y) => ({ type, brand, model, year: String(y), cc: String(cc), front }));

export const VEHICLES: Vehicle[] = [
  ...v("moto", "Yamaha", "R1", [1999, 2000, 2001], 999, 2),
  ...v("moto", "Yamaha", "MT-07", [2018, 2021], 689, 2),
  ...v("moto", "Honda", "CBR 600 RR", [2007, 2012], 599, 2),
  ...v("moto", "Honda", "CB 125 F", [2019], 124, 1),
  ...v("moto", "Kawasaki", "Ninja ZX-6R", [2009, 2019], 636, 2),
  ...v("moto", "Suzuki", "GSX-R 750", [2008, 2014], 750, 2),
  ...v("moto", "BMW", "R 1250 GS", [2019, 2022], 1254, 2),
  ...v("scooter", "Yamaha", "XMAX 300", [2018, 2022], 292, 1),
  ...v("scooter", "Honda", "PCX 125", [2019, 2023], 125, 1),
  ...v("scooter", "Piaggio", "Beverly 350", [2016], 330, 1),
  ...v("atv", "Can-Am", "Outlander 650", [2017, 2021], 650, 2),
  ...v("atv", "Yamaha", "Grizzly 700", [2016, 2020], 686, 2),
  ...v("atv", "CF Moto", "CForce 520", [2021], 495, 2),
  ...v("sxs", "Polaris", "RZR XP 1000", [2018, 2022], 999, 2),
  ...v("sxs", "Can-Am", "Maverick X3", [2020], 900, 2),
];

export const vehicleKey = (x: Vehicle) => [x.type, x.brand, x.model, x.year, x.cc].join("|");
export const vehicleName = (x: Vehicle) => `${x.brand} ${x.model} (${x.year}, ${x.cc} cm³)`;

export type Product = {
  id: string; category: CategoryId; name: string; price: number; image: string;
  side?: Side; unit: string; qty: number; note?: string;
};

const GRADES = [
  { id: "organic", name: "Organic", fata: 149, spate: 119 },
  { id: "sinter", name: "Sinterizate", fata: 189, spate: 159 },
  { id: "hh", name: "Double-H", fata: 249, spate: 199 },
  { id: "racing", name: "Racing", fata: 329, spate: 279 },
];

export function productsFor(x: Vehicle): Product[] {
  const key = vehicleKey(x);
  const sided: Product[] = (["fata", "spate"] as Side[]).flatMap((side) => {
    const sets = side === "fata" ? x.front : 1;
    const where = side === "fata" ? "față" : "spate";
    return GRADES.flatMap((g): Product[] => [
      {
        id: `${key}:placute:${side}:${g.id}`, category: "placute", side, name: g.name,
        price: g[side], image: `/img/pad-${g.id}.webp`, unit: "set de etrier", qty: sets,
        note: sets > 1 ? `Preț pentru un etrier. Puntea ${where} necesită ${sets} seturi.` : "Preț pentru un etrier. Este necesar un set.",
      },
      {
        id: `${key}:discuri:${side}:${g.id}`, category: "discuri", side, name: g.name,
        price: g[side], image: `/img/disc-${g.id}.webp`, unit: "bucată", qty: 1,
      },
    ]);
  });
  const p = (category: CategoryId, id: string, name: string, price: number, image: string): Product =>
    ({ id: `${key}:${category}:${id}`, category, name, price, image: `/img/${image}.webp`, unit: "set", qty: 1 });
  return [
    ...sided,
    p("furtunuri", "fata", "Kit furtunuri frână față", 389, "cat-furtunuri"),
    p("furtunuri", "spate", "Furtun frână spate", 179, "cat-furtunuri"),
    p("furtunuri", "dot4", "Lichid de frână DOT 4", 49, "cat-furtunuri"),
    p("ambreiaje", "std", "Ambreiaj cu plăci fricțiune și discuri și arcuri", 599, "clutch-std"),
    p("ambreiaje", "kevlar", "Ambreiaj cu plăci fricțiune Kevlar și arcuri", 749, "clutch-kevlar"),
    p("ambreiaje", "organic", "Ambreiaj cu plăci fricțiune organice și arcuri", 549, "clutch-organic"),
    p("ambreiaje", "arcuri", "Kit arcuri întărite", 219, "clutch-springs"),
  ];
}

export const lei = (n: number) => `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} lei`;

export function findProduct(id: string) {
  const vehicle = VEHICLES.find((x) => id.startsWith(`${vehicleKey(x)}:`));
  const product = vehicle && productsFor(vehicle).find((p) => p.id === id);
  return vehicle && product ? { vehicle, product } : undefined;
}
