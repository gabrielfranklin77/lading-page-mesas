const url = "https://saa-s-design-reimagined--suportetakebot.replit.app/api/landing/data";

try {
  console.log("[v0] Fetching from:", url);
  const res = await fetch(url);
  console.log("[v0] Status:", res.status);
  console.log("[v0] Headers:", Object.fromEntries(res.headers.entries()));
  const text = await res.text();
  console.log("[v0] Response body:");
  console.log(text);
} catch (err) {
  console.error("[v0] Error:", err.message);
}
