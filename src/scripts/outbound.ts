/**
 * Adds UTM parameters to links that leave this site for one of our own
 * properties: our apps' Shopify App Store listings, and our other sites
 * (misoapps.com, themivo.com and their subdomains). The App Store listing's
 * GA4 then shows which site, page and spot sent the visit.
 *
 * UTM, not surface_*: Shopify sets surface_type and surface_detail itself for
 * visits from inside the App Store (home, search, category...), so faking them
 * from a blog would mislabel the traffic.
 *
 * Left alone: links on the same site (UTM on internal links splits GA
 * sessions), other developers' apps, and links that already carry utm_* or
 * surface_* parameters.
 *
 * Shared between home-page and themivo: keep both copies identical.
 */

/** Handles of our App Store listings (apps.shopify.com/<handle>). */
const OUR_APP_HANDLES = new Set([
	"themivo-wishlist-alerts",
	"so-operations-suite-with-ai",
	"so-history-revert",
	"so-shipping-rules",
	"so-resale-ledger",
]);

const OUR_SITES = /(^|\.)(misoapps\.com|themivo\.com)$/;

const bare = (host: string) => host.replace(/^www\./, "");
const SELF = bare(location.hostname);

/** Page path without a language prefix, e.g. "/blog/best-wishlist-apps-shopify". */
function pagePath(): string {
	return location.pathname.replace(/^\/vi(?=\/|$)/, "").replace(/\/+$/, "") || "/";
}

/** utm_campaign: the post slug on blog posts, otherwise the page path ("home" for /). */
function campaign(path: string): string {
	if (path === "/") return "home";
	const post = path.match(/^\/blog\/([^/]+)$/);
	if (post) return post[1];
	return path.slice(1).replace(/\//g, "-");
}

/** utm_content: where on the page the link sits. */
function placement(link: Element): string {
	if (link.closest("footer")) return "footer";
	if (link.closest("header, nav")) return "nav";
	if (link.closest("article, .prose, .post")) return "article";
	return "page";
}

function isOurs(url: URL): boolean {
	const host = bare(url.hostname);
	if (host === SELF) return false;
	if (host === "apps.shopify.com") return OUR_APP_HANDLES.has(url.pathname.split("/")[1] ?? "");
	return OUR_SITES.test(host);
}

function tag(link: HTMLAnchorElement): void {
	if (link.dataset.utm === "off") return;
	let url: URL;
	try {
		url = new URL(link.href);
	} catch {
		return;
	}
	if (url.protocol !== "https:" && url.protocol !== "http:") return;
	if (!isOurs(url)) return;
	for (const key of url.searchParams.keys()) {
		if (key.startsWith("utm_") || key.startsWith("surface_")) return;
	}
	const path = pagePath();
	url.searchParams.set("utm_source", SELF);
	url.searchParams.set("utm_medium", path === "/blog" || path.startsWith("/blog/") ? "blog" : "website");
	url.searchParams.set("utm_campaign", campaign(path));
	url.searchParams.set("utm_content", placement(link));
	link.href = url.toString();
}

function tagAll(): void {
	document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(tag);
}

tagAll();
// Links added after load (menus, widgets) are tagged as they are used.
const onUse = (event: Event) => {
	const link = (event.target as Element | null)?.closest?.("a[href]");
	if (link instanceof HTMLAnchorElement) tag(link);
};
document.addEventListener("click", onUse, true);
document.addEventListener("auxclick", onUse, true);
document.addEventListener("contextmenu", onUse, true);
