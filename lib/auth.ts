/** HTTP Basic auth, user "admin". Denies everything until ADMIN_PASSWORD is set. */
export function isAdmin(header: string | null) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !header) return false;
  return header === `Basic ${Buffer.from(`admin:${password}`).toString("base64")}`;
}
