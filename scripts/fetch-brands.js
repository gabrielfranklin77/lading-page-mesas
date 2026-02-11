import { writeFileSync, mkdirSync } from "fs";

const BASE = "https://saa-s-design-reimagined--suportetakebot.replit.app";

async function main() {
  // Fetch top 20 brands sorted by revenue (single call)
  console.log("[v0] Fetching top 20 brands by revenue...");
  const res = await fetch(`${BASE}/api/brands?limit=20&sort=revenue`, {
    headers: { Accept: "application/json" },
  });
  const json = await res.json();
  const brands = json.data || json;

  console.log(`[v0] Got ${brands.length} brands\n`);

  for (const b of brands) {
    const rev = b.estimatedRevenueUsd
      ? `$${(b.estimatedRevenueUsd / 1e6).toFixed(1)}M`
      : "N/A";
    console.log(
      `${b.name} | Cat: ${b.category || "?"} | Rev: ${rev} | Ads: ${b.adsCount || 0} | Reach: ${b.estimatedTotalReach || 0} | Country: ${b.targetCountries || "?"}`
    );
  }

  // Log full structure of first brand for reference
  if (brands.length > 0) {
    console.log("\n[v0] FULL STRUCTURE:");
    console.log(JSON.stringify(brands[0], null, 2));
  }

  mkdirSync("data", { recursive: true });
  writeFileSync("data/landing-brands.json", JSON.stringify(brands, null, 2));
  console.log("\n[v0] Saved to data/landing-brands.json");
}

main();
