// Tell IndexNow search engines (Bing, Yandex and others; not Google) which URLs changed.
// Usage, after a deploy that changed pages:   node scripts/indexnow.mjs            (all URLs in the live sitemap)
//                                             node scripts/indexnow.mjs /faq /about (only these paths)
// A 200/202 response means "received", not "indexed". Don't run it on every deploy if nothing changed.
const SITE = process.env.SITE_URL || "https://rajeshbehera.vercel.app";
const KEY = "1334a1a6c8cdaa8828829d49f5c8da80"; // public by design: the same value is served at /1334a1a6c8cdaa8828829d49f5c8da80.txt

const paths = process.argv.slice(2);
let urls = paths.map((p) => new URL(p, SITE).href);
if (!urls.length) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} for ${urls.length} URL(s)`);
