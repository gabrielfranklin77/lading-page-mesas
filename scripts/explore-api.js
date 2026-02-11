const BASE = "https://saa-s-design-reimagined--suportetakebot.replit.app";

const endpoints = [
  "/api/brands?limit=5&sort=revenue",
  "/api/brands?limit=5&sort=mrr",
  "/api/brands?limit=5&category=AI",
  "/api/stats",
  "/api/categories",
  "/api/trends",
  "/api/editors-picks",
  "/api/ads",
  "/api/ads/gallery",
  "/api/compare",
  "/api/plans",
  "/api/pricing",
  "/api/features",
  "/api/landing",
  "/api/landing/stats",
  "/api/landing/brands",
];

async function explore() {
  for (const path of endpoints) {
    try {
      const res = await fetch(`${BASE}${path}`, {
        headers: { "Accept": "application/json" }
      });
      const ct = res.headers.get("content-type") || "";
      const isJson = ct.includes("json");
      if (isJson && res.ok) {
        const data = await res.json();
        const preview = JSON.stringify(data).slice(0, 500);
        console.log(`[v0] ${path} -> ${res.status} OK | ${preview}`);
      } else {
        console.log(`[v0] ${path} -> ${res.status} | JSON: ${isJson}`);
      }
    } catch (err) {
      console.log(`[v0] ${path} -> ERR: ${err.message}`);
    }
  }
}

explore();
