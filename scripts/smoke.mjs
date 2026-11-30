import assert from "node:assert/strict";

const base = process.argv[2] || "http://127.0.0.1:32224";
const main = await fetch(new URL("/", base));
assert.equal(main.status, 200);
const page = await main.text();
assert.match(page, /<h1 id="page-title">3D printing for medical device prototypes and pilot builds<\/h1>/);
assert.match(page, /https:\/\/advanc3dinc\.com\/contact-us\//);
assert.match(page, /https:\/\/product-dev\.advanc3dinc\.com\//);
assert.match(page, /Don’t upload patient information or confidential designs/);
assert.doesNotMatch(page, /<(input|textarea|form)\b/i);
for (const [path, method] of [["/api/contact", "GET"], ["/api/contact", "POST"], ["/thank-you", "GET"]]) {
  const res = await fetch(new URL(path, base), { method, redirect: "manual" });
  assert.equal(res.status, 404, `${method} ${path}`);
}
assert.match(page, /alt="Three black printed forms with ribbed, mesh, and honeycomb surfaces"/);
assert.doesNotMatch(page, /\/staging\/3510\//);
const hero = await fetch(new URL("/medical-hero-printed-forms.webp", base));
assert.equal(hero.status, 200);
assert.match(hero.headers.get("content-type") || "", /image\/webp/);
const social = await fetch(new URL("/medical-social.png", base));
assert.equal(social.status, 200);
assert.match(social.headers.get("content-type") || "", /image\/png/);
console.log("Verified landing content, safe contact link, retired endpoints, local hero image, and social image");
