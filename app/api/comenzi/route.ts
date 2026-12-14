import { findProduct, vehicleName, CATEGORIES } from "@/lib/data";
import { CUSTOMER_FIELDS, PAYMENTS, type Order } from "@/lib/order-types";
import { addOrder } from "@/lib/orders";

const bad = (error: string) => Response.json({ error }, { status: 400 });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.items) || !body.items.length || body.items.length > 50) return bad("Coș invalid.");
  if (!PAYMENTS.includes(body.payment)) return bad("Alege metoda de plată.");

  const customer = {} as Order["customer"];
  for (const f of CUSTOMER_FIELDS) {
    const value = typeof body.customer?.[f] === "string" ? body.customer[f].trim() : "";
    if (!value || value.length > 200) return bad("Completează toate datele de livrare.");
    customer[f] = value;
  }

  // prices and names come from the catalog, never from the browser
  const items: Order["items"] = [];
  for (const line of body.items) {
    const found = typeof line?.id === "string" ? findProduct(line.id) : undefined;
    if (!found || !Number.isInteger(line.count) || line.count < 1 || line.count > 99) return bad("Un produs din coș nu mai este valid.");
    const { product: p, vehicle } = found;
    const category = CATEGORIES.find((c) => c.id === p.category)!.label;
    const side = p.side ? ` · ${p.side === "fata" ? "Față" : "Spate"}` : "";
    items.push({ name: `${category}: ${p.name}${side}`, vehicle: vehicleName(vehicle), price: p.price, unit: p.unit, count: line.count });
  }
  const total = items.reduce((n, i) => n + i.price * i.count, 0);
  const id = await addOrder({ customer, items, total, payment: body.payment });
  return Response.json({ id }, { status: 201 });
}
