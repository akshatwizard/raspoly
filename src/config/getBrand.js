// Brand is resolved from the URL segment that middleware.js adds
// (/about-us on interweavepolytex.com is served from /interweave/about-us).
// This keeps every page statically generated - no per-request headers().
import { getBrandByKey } from "@/config/brands";

export function getBrand(params) {
  return getBrandByKey(params?.brand);
}
