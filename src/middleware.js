import { NextResponse } from "next/server";
import { getBrandKeyFromHost } from "@/config/brands";

// Serve each domain from its own pre-rendered brand segment:
//   raspoly.com/about-us            -> /raspoly/about-us
//   www.interweavepolytex.com/about-us -> /interweave/about-us
// The address bar never changes (rewrite, not redirect).
export function middleware(request) {
  const key = getBrandKeyFromHost(request.headers.get("host"));
  const url = request.nextUrl.clone();
  url.pathname = `/${key}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, static assets, API and anything that looks like a file.
  matcher: ["/((?!_next/|assets/|api/|.*\\..*).*)"],
};
