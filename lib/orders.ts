import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";
import { STATUSES, type Order, type Status } from "./order-types";

type NewOrder = Omit<Order, "id" | "createdAt" | "status">;

// Production (Vercel): Supabase Postgres. Set DATABASE_URL to the
// "Transaction pooler" connection string (port 6543).
// Local development without a database: a JSON file in data/.
const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const sql = url ? postgres(url, { max: 1, prepare: false, idle_timeout: 20, onnotice: () => {} }) : null;

if (!sql && process.env.VERCEL) console.error("DATABASE_URL is missing: orders cannot be saved.");

let table: Promise<unknown> | undefined;
async function db() {
  table ??= sql!`
    create table if not exists orders (
      id integer generated always as identity (start with 1001) primary key,
      created_at timestamptz not null default now(),
      status text not null,
      payment text not null,
      total numeric(10,2) not null,
      customer jsonb not null,
      items jsonb not null
    )`
    // Supabase serves public tables over its API: RLS with no policies blocks that.
    // The app connects as the table owner, which RLS does not restrict.
    .then(() => sql!`alter table orders enable row level security`)
    .catch((e) => {
    table = undefined;
    throw e;
  });
  await table;
  return sql!;
}

export async function readOrders(): Promise<Order[]> {
  if (!sql) return readFileOrders();
  const q = await db();
  const rows = await q`select * from orders order by id`;
  return rows.map((r) => ({
    id: r.id, createdAt: r.created_at.toISOString(), status: r.status, payment: r.payment,
    total: Number(r.total), customer: r.customer, items: r.items,
  }));
}

export async function addOrder(o: NewOrder): Promise<number> {
  if (!sql)
    return updateFile((orders) => {
      const id = orders.reduce((m, x) => Math.max(m, x.id), 1000) + 1;
      orders.push({ ...o, id, createdAt: new Date().toISOString(), status: STATUSES[0] });
      return id;
    });
  const q = await db();
  const [row] = await q`
    insert into orders (status, payment, total, customer, items)
    values (${STATUSES[0]}, ${o.payment}, ${o.total}, ${q.json(o.customer)}, ${q.json(o.items)})
    returning id`;
  return row.id;
}

export async function setStatus(id: number, status: Status) {
  if (!Number.isInteger(id)) return;
  if (!sql)
    return updateFile((orders) => {
      const order = orders.find((o) => o.id === id);
      if (order) order.status = status;
    });
  const q = await db();
  await q`update orders set status = ${status} where id = ${id}`;
}

// ---- local file fallback ----
const FILE = path.join(process.cwd(), "data", "orders.json");

async function readFileOrders(): Promise<Order[]> {
  if (process.env.VERCEL) throw new Error("DATABASE_URL is missing");
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e; // never overwrite a file we could not read
  }
}

let queue: Promise<unknown> = Promise.resolve();
function updateFile<T>(change: (orders: Order[]) => T): Promise<T> {
  const run = queue.then(async () => {
    const orders = await readFileOrders();
    const result = change(orders);
    await mkdir(path.dirname(FILE), { recursive: true });
    await writeFile(`${FILE}.tmp`, JSON.stringify(orders, null, 2));
    await rename(`${FILE}.tmp`, FILE);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}
