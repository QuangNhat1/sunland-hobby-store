import { NextResponse } from "next/server";

// Showroom only. Keep these paths unavailable even if a handler is added.
export function proxy() {
  return new NextResponse(null, {status: 404, headers: {"Cache-Control":"no-store"}});
}

export const config = {
  matcher: [
    "/api/:path*", "/admin/:path*", "/cart/:path*", "/checkout/:path*",
    "/orders/:path*", "/payments/:path*", "/gio-hang/:path*", "/dat-hang/:path*", "/thanh-toan/:path*",
  ],
};
