import type { TypeId } from "@/lib/data";

export default function VehicleIcon({ type, className }: { type: TypeId; className?: string }) {
  const wheels = type === "scooter" ? [[11, 25, 4.5], [38, 25, 4.5]] : [[10, 23, 7], [38, 23, 7]];
  const body = {
    moto: "M10 23l8-9h8l6-4h5M32 10l6 13M18 14l-8-3M17 23h12l5-9",
    scooter: "M11 25c0-9 10-10 14-6l2 6h6l1-17h-5M10 15h13M34 9l4 16",
    atv: "M9 14h10l5 3h9l5-4M14 17h22M29 17l3-9h5M19 23h10",
    sxs: "M5 20l5-5h28l5 5M14 15l4-10h13l6 10M24 5v10M18 23h12",
  }[type];
  return (
    <svg viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {wheels.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
      <path d={body} />
    </svg>
  );
}
