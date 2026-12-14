"use server";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { isAdmin } from "@/lib/auth";
import { STATUSES, type Status } from "@/lib/order-types";
import { setStatus } from "@/lib/orders";

export async function changeStatus(form: FormData) {
  if (!isAdmin((await headers()).get("authorization"))) throw new Error("Unauthorized");
  const status = form.get("status") as Status;
  if (!STATUSES.includes(status)) return;
  await setStatus(Number(form.get("id")), status);
  revalidatePath("/admin");
}
