import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Breadcrumb trail; also how the visitor steps back to change an answer */
export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Navigare" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-1.5">
        {[["Acasă", "/"] as [string, string?], ...items].map(([label, href], i) => (
          <li key={label + i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-muted" aria-hidden />}
            {href ? <Link href={href} className="inline-block py-2 underline decoration-line underline-offset-4 hover:decoration-brand">{label}</Link> : <span aria-current="page" className="text-muted">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function LinkGrid({ items }: { items: { href: string; label: string; note?: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} className="choice flex h-full items-center justify-between gap-3 py-3">
            <span>{i.label}{i.note && <span className="block text-sm text-muted">{i.note}</span>}</span>
            <ChevronRight className="size-4 shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
