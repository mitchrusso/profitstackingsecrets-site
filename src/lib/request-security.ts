const productionOrigins = new Set([
  "https://profitstackingsecrets.com",
  "https://www.profitstackingsecrets.com",
]);

export function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  if (productionOrigins.has(origin)) return true;

  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return origin === new URL(request.url).origin || Boolean(configuredOrigin && origin === configuredOrigin);
}
