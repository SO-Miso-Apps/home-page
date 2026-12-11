import type { PluginContext } from "emdash";

import { type ArticleType, isArticleType } from "./article-types.js";
import { type Article, WriterError, parseArticleData } from "./writer.js";

/**
 * Pre-written posts: articles written ahead of time (outside the Worker) and
 * queued with a publish day. While one is due, a run publishes it instead of
 * asking Claude, so it costs no API credit. Each post goes through the same
 * steps as a generated one (Portable Text, cover, category, tags, publish).
 *
 * Storage, in the plugin's KV (EmDash `options` rows named
 * `plugin:auto-blog:<key>`):
 * - `prewritten:index`: PrewrittenEntry[], one per queued post;
 * - `prewritten:post:<id>`: the post, as the writer's JSON
 *   (title, url_slug, excerpt, seo_title, seo_description, tags, body_markdown).
 */

const KV_INDEX = "prewritten:index";
const postKey = (id: string) => `prewritten:post:${id}`;

export interface PrewrittenEntry {
	id: string;
	/** UTC day (YYYY-MM-DD) from which the post may be published. */
	day: string;
	type: ArticleType;
	title: string;
}

export interface DuePrewritten {
	entry: PrewrittenEntry;
	article: Article;
}

export async function readPrewrittenIndex(ctx: PluginContext): Promise<PrewrittenEntry[]> {
	const index = (await ctx.kv.get<PrewrittenEntry[]>(KV_INDEX)) ?? [];
	return index
		.filter((e) => e && typeof e.id === "string" && typeof e.day === "string" && isArticleType(e.type))
		.sort((a, b) => a.day.localeCompare(b.day) || a.id.localeCompare(b.id));
}

/** The earliest queued post whose day has come, or null. */
export async function duePrewritten(ctx: PluginContext, today: string): Promise<DuePrewritten | null> {
	for (const entry of await readPrewrittenIndex(ctx)) {
		if (entry.day > today) return null;
		const data = await ctx.kv.get<Record<string, unknown>>(postKey(entry.id));
		if (!data) {
			// Index entry without a body: drop it so it does not block the queue.
			await removePrewritten(ctx, entry.id);
			continue;
		}
		try {
			return { entry, article: parseArticleData(data, entry.type) };
		} catch (error) {
			// A broken post is dropped (and the run fails with the reason) so the next one goes out tomorrow.
			await removePrewritten(ctx, entry.id);
			const reason = error instanceof Error ? error.message : String(error);
			throw new WriterError(`Pre-written post "${entry.title}" was invalid and was removed from the queue: ${reason}`);
		}
	}
	return null;
}

/** Take a post out of the queue, once it has been created (so it is never published twice). */
export async function removePrewritten(ctx: PluginContext, id: string): Promise<void> {
	const index = (await ctx.kv.get<PrewrittenEntry[]>(KV_INDEX)) ?? [];
	await ctx.kv.set(
		KV_INDEX,
		index.filter((e) => e.id !== id),
	);
	await ctx.kv.delete(postKey(id));
}
