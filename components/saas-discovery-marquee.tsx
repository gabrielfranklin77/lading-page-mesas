"use client"

import { motion } from "framer-motion"
import {
  TrendingUp,
  ExternalLink,
  Zap,
  Globe,
  Play,
  BarChart3,
  Sparkles,
} from "lucide-react"

// Deterministic number formatter (avoids hydration mismatch from locale differences)
function fmtNum(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

// Curated brands: real API data + Proven SaaS style brands
const saasRows = [
  [
    { name: "Shopify", url: "shopify.com", category: "E-commerce Platform", mrr: "$99.0M", reach: "735.6M", adsCount: 812, activeAds: 773, technology: "React", country: "US", score: 92 },
    { name: "OpenAI", url: "openai.com", category: "AI / LLM", mrr: "$53.3M", reach: "357.2M", adsCount: 774, activeAds: 274, technology: "Next.js", country: "US", score: 95 },
    { name: "Notion", url: "notion.so", category: "Productivity", mrr: "$18.5M", reach: "128.9M", adsCount: 342, activeAds: 198, technology: "React", country: "US", score: 88 },
    { name: "Canva", url: "canva.com", category: "Design Tool", mrr: "$42.1M", reach: "412.7M", adsCount: 1850, activeAds: 1230, technology: "TypeScript", country: "AU", score: 91 },
    { name: "Calendly", url: "calendly.com", category: "Scheduling", mrr: "$8.7M", reach: "89.3M", adsCount: 267, activeAds: 145, technology: "React", country: "US", score: 85 },
    { name: "Figma", url: "figma.com", category: "Design Collab", mrr: "$15.3M", reach: "95.2M", adsCount: 189, activeAds: 112, technology: "TypeScript", country: "US", score: 90 },
    { name: "Slack", url: "slack.com", category: "Communication", mrr: "$65.8M", reach: "298.1M", adsCount: 523, activeAds: 287, technology: "React", country: "US", score: 87 },
    { name: "Stripe", url: "stripe.com", category: "Payments", mrr: "$89.2M", reach: "521.4M", adsCount: 412, activeAds: 356, technology: "Ruby", country: "US", score: 94 },
    { name: "Samsung", url: "samsung.com", category: "Consumer Tech", mrr: "$12.6M", reach: "351.2M", adsCount: 419, activeAds: 419, technology: "Next.js", country: "KR", score: 78 },
    { name: "Disney+", url: "disneyplus.com", category: "Streaming", mrr: "$100.0M", reach: "665.6M", adsCount: 1313, activeAds: 187, technology: "Next.js", country: "US", score: 82 },
  ],
  [
    { name: "HubSpot", url: "hubspot.com", category: "CRM / Marketing", mrr: "$38.4M", reach: "275.6M", adsCount: 1420, activeAds: 893, technology: "React", country: "US", score: 89 },
    { name: "Airtable", url: "airtable.com", category: "Database Tool", mrr: "$11.2M", reach: "72.8M", adsCount: 198, activeAds: 134, technology: "React", country: "US", score: 84 },
    { name: "Loom", url: "loom.com", category: "Video Messaging", mrr: "$7.8M", reach: "56.3M", adsCount: 312, activeAds: 187, technology: "Next.js", country: "US", score: 86 },
    { name: "Intercom", url: "intercom.com", category: "Customer Support", mrr: "$22.1M", reach: "134.5M", adsCount: 567, activeAds: 342, technology: "Ember.js", country: "US", score: 87 },
    { name: "Linear", url: "linear.app", category: "Project Mgmt", mrr: "$4.2M", reach: "31.7M", adsCount: 87, activeAds: 65, technology: "Next.js", country: "US", score: 93 },
    { name: "Webflow", url: "webflow.com", category: "No-Code Builder", mrr: "$13.6M", reach: "98.4M", adsCount: 445, activeAds: 298, technology: "React", country: "US", score: 88 },
    { name: "Vercel", url: "vercel.com", category: "Dev Platform", mrr: "$9.1M", reach: "67.2M", adsCount: 156, activeAds: 112, technology: "Next.js", country: "US", score: 91 },
    { name: "Grammarly", url: "grammarly.com", category: "Writing AI", mrr: "$28.9M", reach: "312.8M", adsCount: 2340, activeAds: 1567, technology: "React", country: "US", score: 86 },
    { name: "American Express", url: "americanexpress.com", category: "FinTech", mrr: "$13.1M", reach: "459.1M", adsCount: 1170, activeAds: 418, technology: "Express.js", country: "US", score: 80 },
    { name: "Zapier", url: "zapier.com", category: "Automation", mrr: "$14.7M", reach: "105.3M", adsCount: 378, activeAds: 234, technology: "Python", country: "US", score: 90 },
  ],
]

function SaaSCard({ brand }: { brand: (typeof saasRows)[0][0] }) {
  const adRatio = brand.activeAds / Math.max(brand.adsCount, 1)
  const adColor =
    adRatio > 0.5
      ? "oklch(0.70 0.18 150)"
      : adRatio > 0.2
        ? "oklch(0.70 0.15 85)"
        : "oklch(0.55 0 0)"

  const scoreColor =
    brand.score >= 90
      ? "oklch(0.70 0.18 150)"
      : brand.score >= 80
        ? "oklch(0.62 0.19 260)"
        : "oklch(0.70 0.15 85)"

  return (
    <div className="group relative flex-shrink-0 w-[320px] p-4 rounded-xl bg-[oklch(0.09_0.012_260)] border border-[oklch(0.16_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.4)] transition-all duration-300 hover:scale-[1.02] cursor-pointer">
      {/* Header: logo + name + score */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <img
            src={`https://www.google.com/s2/favicons?domain=${brand.url}&sz=64`}
            alt={`${brand.name} logo`}
            className="w-9 h-9 rounded-lg bg-[oklch(0.12_0.01_260)] p-0.5 object-contain shrink-0"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=1e293b&color=60a5fa&size=64&bold=true`
            }}
          />
          <div>
            <p className="text-sm font-semibold text-[oklch(0.95_0_0)] leading-tight">
              {brand.name}
            </p>
            <p className="text-xs text-[oklch(0.45_0_0)]">{brand.category}</p>
          </div>
        </div>

        {/* Opportunity Score */}
        <div className="flex flex-col items-center shrink-0">
          <div
            className="relative w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: `conic-gradient(${scoreColor} ${brand.score * 3.6}deg, oklch(0.15 0.01 260) 0deg)`,
            }}
          >
            <div className="w-7 h-7 rounded-full bg-[oklch(0.09_0.012_260)] flex items-center justify-center">
              <span
                className="text-[10px] font-bold font-mono"
                style={{ color: scoreColor }}
              >
                {brand.score}
              </span>
            </div>
          </div>
          <span className="text-[8px] text-[oklch(0.35_0_0)] mt-0.5">Score</span>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="px-2.5 py-2 rounded-lg bg-[oklch(0.07_0.008_260)] border border-[oklch(0.13_0.01_260)]">
          <p className="text-[9px] text-[oklch(0.40_0_0)] uppercase tracking-wider mb-0.5">
            Receita Est.
          </p>
          <p className="text-sm font-bold font-mono text-[oklch(0.97_0_0)]">
            {brand.mrr}
          </p>
        </div>
        <div className="px-2.5 py-2 rounded-lg bg-[oklch(0.07_0.008_260)] border border-[oklch(0.13_0.01_260)]">
          <p className="text-[9px] text-[oklch(0.40_0_0)] uppercase tracking-wider mb-0.5">
            Alcance Total
          </p>
          <p className="text-sm font-bold font-mono text-[oklch(0.75_0.10_220)]">
            {brand.reach}
          </p>
        </div>
      </div>

      {/* Ads health bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <p className="text-[10px] text-[oklch(0.40_0_0)] flex items-center gap-1">
            <Play className="w-2.5 h-2.5" />
            {fmtNum(brand.activeAds)} ativos /{" "}
            {fmtNum(brand.adsCount)} total
          </p>
          <span className="text-[10px] font-mono" style={{ color: adColor }}>
            {Math.round(adRatio * 100)}%
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[oklch(0.12_0.01_260)] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.min(adRatio * 100, 100)}%`,
              backgroundColor: adColor,
            }}
          />
        </div>
      </div>

      {/* Footer: tech + country + actions */}
      <div className="flex items-center justify-between pt-3 border-t border-[oklch(0.14_0.01_260)]">
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] bg-[oklch(0.62_0.19_260/0.1)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.2)]">
            <TrendingUp className="w-2 h-2" />
            {brand.technology}
          </span>
          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] bg-[oklch(0.12_0.01_260)] text-[oklch(0.50_0_0)] border border-[oklch(0.18_0.015_260)]">
            <Globe className="w-2 h-2" />
            {brand.country}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button className="px-2 py-1 rounded-md text-[10px] font-medium bg-[oklch(0.12_0.01_260)] text-[oklch(0.60_0_0)] hover:text-[oklch(0.97_0_0)] border border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.30_0_0)] transition-colors flex items-center gap-1">
            <BarChart3 className="w-2.5 h-2.5" />
            Report
          </button>
          <button className="px-2 py-1 rounded-md text-[10px] font-medium bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] hover:bg-[oklch(0.55_0.19_260)] transition-colors flex items-center gap-1">
            <Zap className="w-2.5 h-2.5" />
            Analisar
          </button>
        </div>
      </div>
    </div>
  )
}

export function SaaSDiscoveryMarquee() {
  return (
    <section
      className="py-8 overflow-hidden"
      aria-label="SaaS brands discovered by MySAAS"
    >
      {/* Section label */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <Sparkles className="w-4 h-4 text-[oklch(0.62_0.19_260)]" />
        <p className="text-xs font-medium text-[oklch(0.45_0_0)] uppercase tracking-widest">
          Mais de 240.000 marcas SaaS monitoradas em tempo real
        </p>
        <Sparkles className="w-4 h-4 text-[oklch(0.62_0.19_260)]" />
      </div>

      <div className="space-y-4">
        {saasRows.map((row, rowIndex) => (
          <div key={rowIndex} className="relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex gap-4"
              animate={{
                x: rowIndex === 0 ? [0, -3400] : [-3400, 0],
              }}
              transition={{
                x: {
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                  duration: rowIndex === 0 ? 80 : 90,
                  ease: "linear",
                },
              }}
            >
              {[...row, ...row, ...row].map((brand, i) => (
                <SaaSCard key={`${brand.name}-${i}`} brand={brand} />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
