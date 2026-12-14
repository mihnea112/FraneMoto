"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES } from "@/lib/data";

export default function CategoryNav() {
  const path = usePathname();
  return (
    <nav aria-label="Categorii de piese" className="bg-ink text-white">
      <ul className="wrap no-bar flex overflow-x-auto">
        {[{ id: "", label: "Acasă" }, ...CATEGORIES].map((c) => {
          const href = c.id ? `/piese/${c.id}` : "/";
          const on = c.id ? path === href || path.endsWith(`/${c.id}`) || path.includes(`/${c.id}/`) : path === "/";
          return (
            <li key={href} className="shrink-0">
              <Link href={href} aria-current={path === href ? "page" : undefined}
                className={`flex min-h-12 items-center rounded-full px-4 font-display text-lg font-semibold ${on ? "bg-brand" : "hover:bg-white/15"}`}>
                {c.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
