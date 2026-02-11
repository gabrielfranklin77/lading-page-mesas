import { writeFileSync, mkdirSync } from "fs";

const BASE = "https://saa-s-design-reimagined--suportetakebot.replit.app";

async function fetchAndSave() {
  try {
    // Fetch brands
    console.log("[v0] Fetching brands...");
    const brandsRes = await fetch(`${BASE}/api/brands?limit=20`, {
      headers: { "Accept": "application/json" }
    });
    const brandsData = await brandsRes.json();
    const brands = brandsData.data || brandsData;
    
    console.log(`[v0] Got ${Array.isArray(brands) ? brands.length : 0} brands`);
    
    // Log full data of first 20 brands
    const top20 = Array.isArray(brands) ? brands.slice(0, 20) : [];
    console.log("[v0] BRANDS DATA:");
    console.log(JSON.stringify(top20, null, 2));
    
    // Save to data file
    mkdirSync("data", { recursive: true });
    writeFileSync("data/brands.json", JSON.stringify(top20, null, 2));
    console.log("[v0] Saved to data/brands.json");
    
    // Get unique categories
    const categories = [...new Set(top20.map(b => b.category).filter(Boolean))];
    console.log("[v0] Categories:", categories);
    
    // Get unique countries
    const countries = [...new Set(top20.map(b => b.targetCountries).filter(Boolean))];
    console.log("[v0] Countries:", countries);
    
  } catch (err) {
    console.error("[v0] Error:", err.message);
  }
}

fetchAndSave();
