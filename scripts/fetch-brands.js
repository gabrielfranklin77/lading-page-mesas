import { writeFileSync, mkdirSync } from "fs";

const BASE = "https://saa-s-design-reimagined--suportetakebot.replit.app";

// Brands shown on Proven SaaS site
const searchTerms = [
  "Notion", "Canva", "Calendly", "Loom", "Figma", 
  "Slack", "Stripe", "Intercom", "Airtable", "Zapier",
  "HubSpot", "Monday", "ClickUp", "Jasper", "Grammarly",
  "Mailchimp", "Typeform", "Webflow", "Framer", "Linear",
  "Vercel", "Supabase", "Retool", "Miro", "Asana"
];

async function searchBrand(name) {
  try {
    const res = await fetch(`${BASE}/api/brands?search=${encodeURIComponent(name)}&limit=1`, {
      headers: { "Accept": "application/json" }
    });
    if (res.ok) {
      const json = await res.json();
      const data = json.data || json;
      if (Array.isArray(data) && data.length > 0) {
        return data[0];
      }
    }
  } catch (e) {}
  return null;
}

async function main() {
  console.log("[v0] Searching for Proven SaaS style brands...\n");
  
  const found = [];
  for (const name of searchTerms) {
    const brand = await searchBrand(name);
    if (brand) {
      console.log(`[v0] FOUND: ${brand.name} | Rev: $${(brand.estimatedRevenueUsd/1e6).toFixed(1)}M | Ads: ${brand.adsCount} | Cat: ${brand.category}`);
      found.push(brand);
    } else {
      console.log(`[v0] NOT FOUND: ${name}`);
    }
  }
  
  console.log(`\n[v0] Found ${found.length}/${searchTerms.length} brands`);
  
  // Also fetch top 30 by different sorts to get variety
  console.log("\n[v0] Fetching top brands by ads count...");
  const byAds = await fetch(`${BASE}/api/brands?limit=30&sort=ads`, { headers: { "Accept": "application/json" } });
  const byAdsData = await byAds.json();
  const adsBrands = (byAdsData.data || []).slice(0, 10);
  console.log("[v0] Top by ads:", adsBrands.map(b => `${b.name}(${b.adsCount})`).join(", "));

  // Merge all unique brands
  const allBrands = [...found];
  for (const b of adsBrands) {
    if (!allBrands.find(x => x.id === b.id)) {
      allBrands.push(b);
    }
  }
  
  console.log(`\n[v0] Total unique brands: ${allBrands.length}`);
  console.log("[v0] All brand names:", allBrands.map(b => b.name).join(", "));
  
  // Log full data structure of first brand
  if (allBrands.length > 0) {
    console.log("\n[v0] FULL BRAND STRUCTURE (first brand):");
    console.log(JSON.stringify(allBrands[0], null, 2));
  }

  mkdirSync("data", { recursive: true });
  writeFileSync("data/landing-brands.json", JSON.stringify(allBrands, null, 2));
  console.log("[v0] Saved to data/landing-brands.json");
}

main();
