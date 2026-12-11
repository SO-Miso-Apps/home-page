/**
 * Our own live Shopify apps (Themivo and its sister studio Miso Apps), as listed
 * on the Shopify App Store. Comparison posts add one of these as a contender only
 * when the post's category is in its `niches`.
 *
 * Facts (pricing, features, ratings) checked on the App Store listings on 2026-11-23. Update this file when a
 * listing, price or feature changes, or when a new app goes live. Never list an
 * app here before its App Store page is public, and take it out when the listing
 * says "This app is not currently available on the Shopify App Store"
 * (SO: Sticky Add To Cart and Pactly: B2B Company Pricing, removed 2026-11-23).
 * SO: Resale Ledger added from its listing on 2026-12-04. Names and ratings rechecked on
 * the listings on 2026-12-08 (the history app is listed as "SO: Product History - Revert"
 * and the consignment app as "Resale Ledger: Consignment").
 */

import { BRAND } from "./brand.js";

export type Publisher = "Themivo" | "Miso Apps";

export interface OurApp {
	name: string;
	publisher: Publisher;
	url: string;
	/** App categories this app genuinely competes in. */
	niches: string[];
	pricing: string;
	/** App Store rating as listed, e.g. "5.0 (5 reviews)", or "No reviews yet". */
	rating: string;
	features: string[];
	/** Honest limits, so the article can say who should pick something else. */
	limits: string[];
}

export const OUR_APPS: OurApp[] = [
	{
		name: "Themivo Wishlist & Alerts",
		publisher: "Themivo",
		url: "https://apps.shopify.com/themivo-wishlist-alerts",
		niches: [
			"wishlist apps",
			"save for later",
			"back in stock alerts",
			"price drop alerts",
			"low stock alerts",
		],
		rating: "5.0 (10 reviews)",
		pricing: "Free: every feature included, no paid plans and no plan limits.",
		features: [
			"Guest wishlists without an account; the list moves to the customer account at sign-in, and Sign in with Shop (optional) keeps a guest's list on every device",
			"Multiple named lists per shopper (up to 20 lists, including Saved for later, and 500 items each), with Move to another list",
			"Shareable read-only list links, a one-click cart link for gift lists, and signed-in collaborators, invited by link, who can add and remove items",
			"Save for later button in the cart",
			"Back in stock, price drop (minimum drop 1 to 90%), low stock (threshold 1 to 1000 units) and wishlist reminder emails with editable templates; back in stock, price drop and low stock emails have a Buy now link that opens checkout with the variant in the cart, and an optional discount code",
			"Emails sent by Themivo's mail service with no setup, or from the store's own SMTP server; alerts also go to Klaviyo and Omnisend as events",
			"Shopify Flow: six triggers (item added, item removed, back in stock, low stock, price drop, reminder) and an action that checks whether a product is in a wishlist",
			"Analytics: wishlist adds, add to cart rate, orders and wishlist revenue with an attribution window (1 to 90 days), most wishlisted products, a per-customer view, CSV exports, and events in Shopify Analytics and ShopifyQL",
			"Wishlist adds sent to GA4, Meta or TikTok through Shopify custom pixels, and to Google Tag Manager through the dataLayer, for retargeting",
			"Shopify POS: staff see a customer's wishlist with stock at their location, add items to the cart and save products for the customer",
			"Wishlist page and blocks in Shopify customer accounts",
			"Appearance editor with live preview: five button styles, accent color, heart, star, bookmark or custom icon, button on the product page and product images, header counter, and a drawer, popup or page view",
			"Hide rules that hide the wishlist button, or the price inside the wishlist, by product, collection, tag or product type",
			"Every wishlist text on the storefront can be edited and translated, with CSV import and export",
			"Import wishlists from another app by CSV, export every saved item, and copy settings to another store",
			"Developer tools: JavaScript API (window.Wishlist), REST API with scoped API keys, signed webhooks, CSS variables and custom CSS",
			"Headless and Hydrogen storefronts with one script tag (signed-in customers need a token from your server), or the REST API",
		],
		limits: [
			"Launched in October 2026, so it has only a few reviews so far (5.0 from 10 reviews on 2026-12-11)",
			"Guests have no email address, so alerts and Flow triggers go to signed-in customers only; price drop, low stock and reminder alerts also need email marketing consent",
			"POS and customer account screens are in English only",
			"Focused on wishlists and stock or price alerts, not a full email marketing tool",
		],
	},
	{
		name: "SO: Auto Tags | All-in-One",
		publisher: "Miso Apps",
		url: "https://apps.shopify.com/so-operations-suite-with-ai",
		niches: [
			"auto tagging apps",
			"order tagging",
			"customer tagging",
			"product tagging",
			"bulk tag editing and cleanup",
		],
		rating: "5.0 (3 reviews)",
		pricing:
			"Free plan (unlimited rules, 200 tags a month, 500 bulk and 500 cleaner operations a month, 10 AI rule generations). Basic $4.99/month or $49.99/year. Pro $14.99/month or $144.99/year (unlimited, plus backup and revert). 7-day free trial on paid plans.",
		features: [
			"Rule-based auto tagging for orders, customers and products, on new and updated records or on an hourly, daily, weekly or monthly schedule",
			"Conditions on order fields (for example totals, payment and fulfillment status, source name, discount codes, shipping address, line item SKU or vendor), customer fields (total spent, order count, location, marketing consent) and product fields (title, vendor, product type, tags, variant price, inventory quantity, status)",
			"Describe a rule in plain language and AI drafts it",
			"Bulk add, replace or remove tags on products, customers and orders; merge and cleanup scans cover products and customers",
			"Backdated runs that tag historical records",
			"120+ prebuilt workflows; works with Shopify Flow and Klaviyo",
			"Backup and revert of tag changes on the Pro plan",
		],
		limits: [
			"Small number of reviews so far",
			"Tagging focused; not a general workflow builder",
			"No collection condition for product rules",
			"Backdated and scheduled order runs cover open orders and read core order fields only (totals, status, payment, shipping address, tags), so rules on source name, discount codes or line items tag new orders only",
			"Stock changes alone do not re-check a product; stock-based product tags need a scheduled rule",
			"Backdated runs count toward the monthly tag allowance (200 on Free, 2,000 on Basic, unlimited on Pro)",
		],
	},
	{
		name: "SO: Product History - Revert",
		publisher: "Miso Apps",
		url: "https://apps.shopify.com/so-history-revert",
		niches: [
			"product backup apps",
			"product version history",
			"undo product edits",
			"store audit log",
			"restore deleted products",
		],
		rating: "5.0 (3 reviews)",
		pricing:
			"Free (10 products tracked, 1 month of history, 10 reverts a month). Starter $7.99/month or $79.99/year (30 products, 3 months of history, restore deleted products). Growth $12.99/month or $129.99/year (100 products, 6 months). Scale $17.99/month or $179.99/year (2,000 products, 12 months, email alerts on changes and reverts, bulk restore to an earlier point). Enterprise $34.99/month or $349.99/year (15,000 products, 24 months). Unlimited one-click reverts on paid plans. 7-day free trial on paid plans.",
		features: [
			"Logs changes to products, variants, images, metafields, SEO, tags and collections",
			"Old and new values side by side, word by word and image by image",
			"Names the staff member for product creations, deletions, status and publishing changes, and for edits made inside the app (other edits are logged with the author shown as Unknown)",
			"Revert one field, one edit, or many changes at once",
			"Roll a product back to an earlier point in time",
			"Restore deleted products as drafts with variants, images and collections",
		],
		limits: [
			"Tracks products automatically, up to the plan's product limit (there is no picker to choose which products); changes to untracked products are not recorded",
			"A deleted product can be restored only if it was tracked before it was deleted, and restoring deleted products needs a paid plan",
			"Covers products only, not a full store backup (orders, customers, theme)",
			"Tracked-product limits on each plan (10 products on the free plan)",
			"English only",
		],
	},
	{
		name: "SO: Shipping rules | ETA",
		publisher: "Miso Apps",
		url: "https://apps.shopify.com/so-shipping-rules",
		niches: [
			"shipping rules apps",
			"hide shipping rates",
			"rename or reorder delivery methods at checkout",
			"conditional shipping rates",
			"estimated delivery date apps",
		],
		rating: "5.0 (3 reviews)",
		pricing: "Free (no paid plans listed).",
		features: [
			"Hide, show, rename or reorder any delivery method at checkout",
			"34 conditions across address, cart, products, customer and time (for example country, zip code, PO Box, cart total, weight, collections, customer tags, B2B status, time of day)",
			"Optional PO Box blocking: stops checkout when the shipping address is a PO Box, with editable PO Box keywords",
			"Visual rule builder with AND/OR groups, no code or scripts",
			"Estimated delivery dates based on delivery days and order cutoff",
			"Export rules to a file and import them into other stores",
			"App admin available in 17 languages",
		],
		limits: [
			"Launched in October 2026, so it has three reviews so far",
			"Controls which existing delivery methods show and how; it does not calculate carrier rates or print labels",
		],
	},
	{
		name: "Resale Ledger: Consignment",
		publisher: "Miso Apps",
		url: "https://apps.shopify.com/so-resale-ledger",
		niches: [
			"consignment apps",
			"consignor payouts and splits",
			"resale, thrift and vintage shop management",
			"consignment for shopify pos",
			"scheduled markdowns for consigned items",
		],
		rating: "No reviews yet",
		pricing:
			"Starter $29/month (up to 100 active consignors). Shop $59/month (unlimited active consignors). Both plans include intake with barcode labels, the ledger, markdowns and payout runs, the consignor portal and the POS tile. 14-day free trial; no free plan.",
		features: [
			"Take in a whole bag at once: each item becomes a Shopify product with a SKU and a barcode label",
			"Every sale and refund records the consignor's share automatically; products, inventory and orders stay in Shopify",
			"A split and term per consignor, with scheduled markdowns and expiry",
			"Pay everyone in one run by cash, check, bank transfer or store credit, with a printable statement and CSV export",
			"A private, read-only portal where each consignor sees their items, sales, balance and payouts",
			"Shopify POS tile for consignor lookup and quick intake at the counter; Shopify Flow triggers for expired items and payouts ready",
		],
		limits: [
			"Launched in December 2026, so it has no reviews yet",
			"No free plan (from $29/month after the 14-day trial)",
			"One location and one currency: inventory is set at the primary location and amounts use the shop currency",
			"English only",
		],
	},
];

/** Apps announced but not live. They must never appear as an option. */
export const UNRELEASED = [
	"a Themivo bundles and frequently-bought-together app",
	"a Themivo cart and post-purchase upsell app",
];

/** The italic line that goes under an app's heading in an article. */
export function disclosureFor(app: OurApp): string {
	return app.publisher === BRAND.publisher
		? "_Disclosure: we make this app._"
		: `_Disclosure: ${app.publisher}, our sister studio, makes this app._`;
}

export function ourAppsBrief(): string {
	const apps = OUR_APPS.map((app) =>
		[
			`### ${app.name} (by ${app.publisher})`,
			`Disclosure line: ${disclosureFor(app)}`,
			`App Store: ${app.url}`,
			`Competes in: ${app.niches.join("; ")}`,
			`Pricing: ${app.pricing}`,
			`Rating on the App Store: ${app.rating}`,
			`Features:\n${app.features.map((f) => `- ${f}`).join("\n")}`,
			`Honest limits:\n${app.limits.map((l) => `- ${l}`).join("\n")}`,
		].join("\n"),
	).join("\n\n");
	return `${apps}\n\nNot available yet, never present as an option: ${UNRELEASED.join("; ")}.`;
}
