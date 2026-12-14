import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/lib/data";
import { INFO } from "@/lib/info";

export default function Footer() {
  const link = "inline-block py-1.5 hover:text-brand";
  const columns = [
    { title: "Piese", links: CATEGORIES.map((c) => [`/piese/${c.id}`, c.label]) },
    { title: "Informații", links: INFO.map((i) => [`/info/${i.slug}`, i.title]) },
    { title: "Cumpărături", links: [["/cos", "Coșul meu"], ["/favorite", "Favorite"], ["/comanda", "Finalizare comandă"]] },
  ];
  return (
    <footer className="mt-16 border-t border-ink text-sm">
      <div className="wrap grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <Image src="/img/logo.png" alt="FraneMoto" width={918} height={281} className="h-12 w-auto" />
          <p className="mt-3 text-muted">Frână și ambreiaj pentru motociclete, scootere, ATV și SXS.</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="mb-2 font-bold">{c.title}</h2>
            <ul>{c.links.map(([href, label]) => <li key={href}><Link href={href} className={link}>{label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="wrap border-t border-line py-4 text-muted">© {new Date().getFullYear()} FraneMoto</p>
    </footer>
  );
}
