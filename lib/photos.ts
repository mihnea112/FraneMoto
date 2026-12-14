import type { Vehicle } from "./data";

// wheels: clickable spots (both wheels and the clutch), in % of the picture (from left, from top)
export type Spot = "fata" | "spate" | "ambreiaj";
type Wheels = Record<Spot, [number, number]>;
type Credit = { author: string; license: string; licenseUrl: string; source: string };
type Photo = { src: string; size: [number, number]; wheels: Wheels; credit?: Credit };

const GENERIC: Record<Vehicle["type"], Wheels> = {
  moto: { fata: [70, 79], spate: [21, 76], ambreiaj: [47, 67] },
  scooter: { fata: [74, 81], spate: [26, 77], ambreiaj: [45, 72] },
  atv: { fata: [47, 81], spate: [20, 77], ambreiaj: [37, 60] },
  sxs: { fata: [63, 80], spate: [91, 70], ambreiaj: [72, 56] },
};

// Key: "Brand Model Year" (exact version) or "Brand Model".
// Wikimedia Commons photos (some cropped). Their licences require the credit shown under the picture.
const PHOTOS: Record<string, Photo> = {
  "Yamaha R1 1999": { src: "/img/bikes/yamaha-r1-1999.webp", size: [408, 272], wheels: { fata: [86, 77], spate: [21, 70], ambreiaj: [46, 61] } },
  "BMW R 1250 GS": {
    src: "/img/bikes/bmw-r-1250-gs.webp", size: [960, 720], wheels: { fata: [15, 80], spate: [84, 80], ambreiaj: [51, 66] },
    credit: { author: "San Andreas", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:BMW_R1250GS_HP_2018-10-12.jpg" },
  },
  "Honda CB 125 F": {
    src: "/img/bikes/honda-cb-125-f.webp", size: [960, 540], wheels: { fata: [74, 77], spate: [25, 77], ambreiaj: [49, 60] },
    credit: { author: "Hasan HH", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:CB_125_F_in_Pakistan.jpg" },
  },
  "Honda CBR 600 RR": {
    src: "/img/bikes/honda-cbr-600-rr.webp", size: [960, 720], wheels: { fata: [76, 74], spate: [21, 67], ambreiaj: [42, 59] },
    credit: { author: "PekePON", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:HONDA_CBR600RR_2007TMCS.jpg" },
  },
  "Kawasaki Ninja ZX-6R": {
    src: "/img/bikes/kawasaki-ninja-zx-6r.webp", size: [960, 664], wheels: { fata: [83, 77], spate: [10, 58], ambreiaj: [43, 58] },
    credit: { author: "Sound Media", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Kawasaki_Ninja_ZX-6R_ZX636G.jpg" },
  },
  "Suzuki GSX-R 750": {
    src: "/img/bikes/suzuki-gsx-r-750.webp", size: [620, 420], wheels: { fata: [69, 75], spate: [24, 65], ambreiaj: [45, 58] },
    credit: { author: "Muaddib.1402", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:2011_Suzuki_GSX-R750.jpg" },
  },
  "Piaggio Beverly 350": {
    src: "/img/bikes/piaggio-beverly-350.webp", size: [960, 640], wheels: { fata: [68, 83], spate: [12, 72], ambreiaj: [33, 68] },
    credit: { author: "Thesupermat", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Paris_-_Salon_de_la_moto_2011_-_Piaggio_-_Beverly_Sport_Touring_350_-_004.jpg" },
  },
  "Yamaha XMAX 300": {
    src: "/img/bikes/yamaha-xmax-300.webp", size: [960, 640], wheels: { fata: [18, 70], spate: [88, 46], ambreiaj: [66, 57] },
    credit: { author: "Chanokchon", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:2022_Yamaha_XMAX_300_Connected.jpg" },
  },
  "Honda PCX 125": {
    src: "/img/bikes/honda-pcx-125.webp", size: [960, 1040], wheels: { fata: [71, 80], spate: [20, 42], ambreiaj: [36, 57] },
    credit: { author: "Hà Xe Ga", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:2019_Honda_PCX_125.jpg" },
  },
};

export function vehiclePhoto(v: Vehicle) {
  const own = PHOTOS[`${v.brand} ${v.model} ${v.year}`] ?? PHOTOS[`${v.brand} ${v.model}`];
  // no photo yet: show a generic one for the type, and say so
  if (own) return { ...own, generic: false };
  return { src: `/img/type-${v.type}.webp`, size: [346, 232] as [number, number], wheels: GENERIC[v.type], credit: undefined, generic: true };
}
