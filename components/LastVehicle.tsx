"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useStore } from "./Store";

/** Remembers the vehicle whose page is open */
export function Remember({ path, name }: { path: string; name: string }) {
  const { ready, setLast } = useStore();
  useEffect(() => { if (ready) setLast({ path, name }); }, [ready, path, name]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Shortcut back to the remembered vehicle */
export function Resume({ category = "" }: { category?: string }) {
  const { last } = useStore();
  if (!last) return null;
  return (
    <p className="border-l border-ink pl-3">
      Ultimul tău vehicul: <Link href={category ? `${last.path}/${category}` : last.path} className="font-bold underline">{last.name}</Link>
    </p>
  );
}
