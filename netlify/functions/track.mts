import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

// Anonymous counters only: city views, page views, country, day, tool events.
// No IP addresses, cookies, or user IDs are stored.
type Payload =
  | { type: "pageview"; path: string }
  | { type: "event"; name: string; params?: Record<string, string | number> };

const BOT = /bot|crawl|spider|slurp|headless|preview|lighthouse/i;
const SLUG = /^[a-z0-9-]{1,60}$/;
const EVENT = /^[a-z_]{1,40}$/;

function dayIST(): string {
  return new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

function keysForPageview(path: string, country: string): string[] {
  const clean = path.split("?")[0].split("#")[0].slice(0, 120) || "/";
  const keys = [`page${clean}`, `day/${dayIST()}`, `country/${country}`];
  const city = clean.match(/^\/cost-of-living\/([a-z0-9-]+)/);
  if (city && SLUG.test(city[1])) keys.push(`city/${city[1]}`);
  const pair = clean.match(/^\/compare\/([a-z0-9-]+)-vs-([a-z0-9-]+)$/);
  if (pair && SLUG.test(pair[1]) && SLUG.test(pair[2])) {
    keys.push(`pair/${pair[1]}-vs-${pair[2]}`, `city/${pair[1]}`, `city/${pair[2]}`);
  }
  return keys;
}

async function bump(store: ReturnType<typeof getStore>, keys: string[]) {
  for (const key of keys) {
    const current = (await store.get(key, { type: "json" })) as number | null;
    await store.setJSON(key, (current ?? 0) + 1);
  }
}

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  if (BOT.test(req.headers.get("user-agent") ?? "")) return new Response(null, { status: 204 });

  let body: Payload;
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new Response(null, { status: 400 });
  }

  const country = (context.geo?.country?.code ?? req.headers.get("x-country") ?? "XX")
    .slice(0, 2)
    .toUpperCase();
  const store = getStore("stats");

  if (body.type === "pageview" && typeof body.path === "string") {
    await bump(store, keysForPageview(body.path, country));
  } else if (body.type === "event" && typeof body.name === "string" && EVENT.test(body.name)) {
    const keys = [`event/${body.name}`];
    const city = body.params?.city;
    if (typeof city === "string" && SLUG.test(city)) keys.push(`tool/${body.name}/${city}`);
    await bump(store, keys);
  } else {
    return new Response(null, { status: 400 });
  }

  return new Response(null, { status: 204 });
};

export const config: Config = { path: "/api/track" };
