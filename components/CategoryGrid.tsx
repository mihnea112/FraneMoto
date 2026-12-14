import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CATEGORIES, type Vehicle } from "@/lib/data";
import { categoryPath } from "@/lib/routes";

export default function CategoryGrid({ vehicle }: { vehicle?: Vehicle }) {
  return (
    <ul className="sheet grid gap-x-12 sm:grid-cols-2">
      {CATEGORIES.map((c) => (
        <li key={c.id} className="border-b border-line">
          <Link href={vehicle ? categoryPath(vehicle, c.id) : `/piese/${c.id}`} className="group flex min-h-20 items-center gap-4">
            <span className="relative h-14 w-24 shrink-0">
              <Image src={`/img/cat-${c.id}.webp`} alt="" fill sizes="96px" className="object-contain" />
            </span>
            <span className="mr-auto font-display text-2xl font-bold group-hover:text-brand">{c.label}</span>
            <ChevronRight className="size-5 text-muted" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
