import { NextResponse, type NextRequest } from "next/server";
import { isAdmin } from "@/lib/auth";

export const config = { matcher: ["/admin/:path*"] };

export function proxy(request: NextRequest) {
  if (isAdmin(request.headers.get("authorization"))) return NextResponse.next();
  return new NextResponse("Autentificare necesară.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="FraneMoto admin", charset="UTF-8"' },
  });
}
