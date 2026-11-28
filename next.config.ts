import type { NextConfig } from "next";

/**
 * Extra hosts allowed to load Next.js dev resources.
 *
 * `next dev` only trusts localhost by default; when the dev server is reached
 * through a hostname (tunnel, proxy or codespace), those requests are blocked
 * and the page loads without hydrating, so the UI looks frozen. Set
 * NEXT_ALLOWED_DEV_ORIGINS to a comma separated list of hostnames to allow.
 * Local development is unaffected when the variable is unset.
 */
const allowedDevOrigins = (process.env.NEXT_ALLOWED_DEV_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  ...(allowedDevOrigins.length > 0 ? { allowedDevOrigins } : {}),
};

export default nextConfig;
