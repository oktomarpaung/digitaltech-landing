import assert from "node:assert/strict";

const baseUrl = process.env.SUARA_KAMPUS_PAGE_URL || "http://127.0.0.1:3000";
const routes = [
  "/",
  "/suara-kampus/",
  "/privacy/",
  "/suara-kampus/terima-kasih/?id=SKD26-ABCDEF12&early=1&interview=1&report=1",
];

const pages = await Promise.all(
  routes.map(async (path) => {
    const response = await fetch(`${baseUrl}${path}`);
    return { path, status: response.status, html: await response.text() };
  })
);

for (const page of pages) assert.equal(page.status, 200, page.path);
assert.ok(pages[0].html.includes('href="/suara-kampus"'));
assert.ok(!pages[0].html.includes('href="#suara-kampus"'));
assert.ok(pages[1].html.includes("Bagaimana Seharusnya Platform Digital Kampus Dibangun"));
assert.ok(pages[1].html.includes("Suara Kampus Digital 2026 | DigitalTech"));
assert.ok(pages[1].html.includes("Nama Institusi"));
assert.ok(pages[2].html.includes("Privacy Notice"));
assert.ok(pages[3].html.includes("SKD26-ABCDEF12"));
assert.ok(pages[3].html.includes("noindex"));

const getApi = await fetch(`${baseUrl}/api/suara-kampus/`);
assert.equal(getApi.status, 405);

console.log("PASS page routes, metadata, homepage CTA, thank-you flags, API method (405)");
