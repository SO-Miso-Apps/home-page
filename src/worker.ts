import handler, { createScheduledHandler, PluginBridge } from "@emdash-cms/cloudflare/worker";

export { PluginBridge };

const CANONICAL_HOST = "misoapps.com";

/**
 * One URL per page for search engines: www.misoapps.com and plain http
 * redirect permanently to https://misoapps.com with the same path and query.
 * Local, preview and workers.dev hosts are left alone.
 */
function canonicalRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  const isOurs = url.hostname === CANONICAL_HOST || url.hostname === `www.${CANONICAL_HOST}`;
  if (!isOurs) return null;
  if (url.hostname === CANONICAL_HOST && url.protocol === "https:") return null;
  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  url.port = "";
  // 308 keeps the method and body for form posts; 301 for everything a crawler sees.
  const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
  return Response.redirect(url.href, status);
}

export default {
  ...handler,
  async fetch(request, env, ctx) {
    const redirect = canonicalRedirect(request);
    if (redirect) return redirect;
    return handler.fetch!(request, env, ctx);
  },
  scheduled: createScheduledHandler(),
} satisfies ExportedHandler;
