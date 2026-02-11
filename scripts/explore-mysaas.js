const BASE = "https://saa-s-design-reimagined--suportetakebot.replit.app";

async function main() {
  try {
    // Step 1: Login
    console.log("[v0] Logging in...");
    const loginRes = await fetch(`${BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "demo@adinsightpro.com", password: "demo123" }),
      redirect: "manual"
    });
    console.log("[v0] Login status:", loginRes.status);
    const loginContentType = loginRes.headers.get("content-type") || "";
    
    let token = null;
    let cookies = loginRes.headers.get("set-cookie") || "";
    console.log("[v0] Cookies:", cookies.substring(0, 200));
    
    if (loginContentType.includes("json")) {
      const loginData = await loginRes.json();
      console.log("[v0] Login response:", JSON.stringify(loginData).substring(0, 500));
      token = loginData.token || loginData.accessToken || loginData.data?.token;
    }

    // Step 2: Try different auth approaches to access internal pages
    const headers = { "Accept": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    if (cookies) headers["Cookie"] = cookies;

    // Step 3: Explore API endpoints with auth
    const endpoints = [
      "/api/brands?limit=5",
      "/api/brands/search?q=shopify",
      "/api/ads",
      "/api/ads/gallery",
      "/api/trends",
      "/api/dashboard",
      "/api/dashboard/stats",
      "/api/editor-picks",
      "/api/editors-picks",
      "/api/comparison",
      "/api/atlas",
      "/api/alerts",
      "/api/categories",
      "/api/user/profile",
    ];

    for (const path of endpoints) {
      try {
        const res = await fetch(`${BASE}${path}`, { headers });
        const ct = res.headers.get("content-type") || "";
        const isJson = ct.includes("json");
        console.log(`\n[v0] ${path} -> ${res.status} | JSON: ${isJson}`);
        if (isJson && res.status === 200) {
          const data = await res.json();
          console.log(JSON.stringify(data).substring(0, 800));
        }
      } catch (err) {
        console.log(`[v0] ${path} -> ERROR: ${err.message}`);
      }
    }
  } catch (err) {
    console.error("[v0] Fatal error:", err.message);
  }
}

main();
