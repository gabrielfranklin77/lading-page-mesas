const BASE = "https://saa-s-design-reimagined--suportetakebot.replit.app";

async function main() {
  // 1. Fetch top 20 brands with full data
  console.log("[v0] === BRANDS (top 20) ===");
  const brandsRes = await fetch(`${BASE}/api/brands?limit=20&sort=revenue`, {
    headers: { "Accept": "application/json" }
  });
  const brandsData = await brandsRes.json();
  const brands = brandsData.data || [];
  console.log(`[v0] Got ${brands.length} brands`);
  
  // Log key fields for each brand
  for (const b of brands) {
    console.log(`[v0] BRAND: ${b.name} | MRR: $${b.estimatedMonthlyRevenueUsd} | Revenue: $${b.estimatedRevenueUsd} | Ads: ${b.adsCount} (active: ${b.activeAds}, inactive: ${b.inactiveAds}) | Reach: ${b.totalReach} | Category: ${b.category} | Country: ${b.targetCountries} | Tech: ${b.technology} | Score: ${b.aiOpportunityScore} | URL: ${b.url} | Creative: ${b.featuredCreative}`);
  }

  // 2. Fetch editor picks (full response)  
  console.log("\n[v0] === EDITOR PICKS ===");
  const picksRes = await fetch(`${BASE}/api/editor-picks`, {
    headers: { "Accept": "application/json" }
  });
  const picksData = await picksRes.json();
  console.log("[v0] PICKS FULL:", JSON.stringify(picksData, null, 2));

  // 3. Try single brand detail
  console.log("\n[v0] === BRAND DETAIL (Sky) ===");
  const detailRes = await fetch(`${BASE}/api/brands/117230778296352`, {
    headers: { "Accept": "application/json" }
  });
  const ct = detailRes.headers.get("content-type") || "";
  if (ct.includes("json")) {
    const detail = await detailRes.json();
    console.log("[v0] DETAIL:", JSON.stringify(detail, null, 2).slice(0, 2000));
  } else {
    console.log("[v0] Brand detail returned non-JSON:", detailRes.status);
  }

  // 4. Try brand ads
  console.log("\n[v0] === BRAND ADS (Sky) ===");
  const adsRes = await fetch(`${BASE}/api/brands/117230778296352/ads`, {
    headers: { "Accept": "application/json" }
  });
  const actAds = adsRes.headers.get("content-type") || "";
  if (actAds.includes("json")) {
    const ads = await adsRes.json();
    console.log("[v0] ADS:", JSON.stringify(ads, null, 2).slice(0, 2000));
  } else {
    console.log("[v0] Ads returned non-JSON:", adsRes.status);
  }

  // 5. Try trends with auth
  console.log("\n[v0] === TRENDS ===");
  const trendsRes = await fetch(`${BASE}/api/trends?days=30`, {
    headers: { "Accept": "application/json" }
  });
  const trendsData = await trendsRes.json();
  console.log("[v0] TRENDS:", JSON.stringify(trendsData, null, 2).slice(0, 2000));
}

main().catch(e => console.error("[v0] Fatal:", e.message));
