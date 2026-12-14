export const STATUSES = ["Nouă", "Confirmată", "Expediată", "Finalizată", "Anulată"] as const;
export type Status = (typeof STATUSES)[number];

export const CUSTOMER_FIELDS = ["name", "phone", "email", "address", "city", "county"] as const;
export const PAYMENTS = ["Ramburs la livrare", "Transfer bancar"];

export type Order = {
  id: number; createdAt: string; status: Status; payment: string; total: number;
  customer: Record<(typeof CUSTOMER_FIELDS)[number], string>;
  items: { name: string; vehicle: string; price: number; unit: string; count: number }[];
};
