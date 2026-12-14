import { notFound } from "next/navigation";
import { INFO } from "@/lib/info";

export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ pagina: string }> }) {
  const { pagina } = await params;
  return { title: INFO.find((i) => i.slug === pagina)?.title, alternates: { canonical: `/info/${pagina}` } };
}
export const generateStaticParams = () => INFO.map((i) => ({ pagina: i.slug }));

export default async function Page({ params }: { params: Promise<{ pagina: string }> }) {
  const { pagina } = await params;
  const info = INFO.find((i) => i.slug === pagina);
  if (!info) notFound();
  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="title">{info.title}</h1>
      <p className="sheet pt-3">Pagină în lucru. Aici trebuie completate:</p>
      <ul className="list-disc space-y-1 pl-6">{info.items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}
