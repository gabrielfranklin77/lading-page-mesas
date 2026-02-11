"use client"

import { motion } from "framer-motion"
import { TrendingUp, ExternalLink, Zap, Globe, Play, BarChart3 } from "lucide-react"

// Real data from MySAAS API - hardcoded for performance
const saasRows = [
  [
    { name: "Sky", url: "sky.com", category: "Content & Media", mrr: "$261.6M", reach: "1.74B", adsCount: 3956, activeAds: 313, technology: "Next.js", country: "UK" },
    { name: "Alibaba.com", url: "m.alibaba.com", category: "B2B SaaS", mrr: "$180.2M", reach: "1.63B", adsCount: 87966, activeAds: 27362, technology: "Unknown", country: "Global" },
    { name: "My IQ", url: "myiq.com", category: "EdTech B2C", mrr: "$17.9M", reach: "1.0B", adsCount: 14872, activeAds: 3582, technology: "Next.js", country: "Global" },
    { name: "Shopify", url: "shopify.com", category: "E-commerce", mrr: "$99.0M", reach: "735.6M", adsCount: 812, activeAds: 773, technology: "Shopify", country: "UK" },
    { name: "Disney+", url: "disneyplus.com", category: "Streaming", mrr: "$100.0M", reach: "665.6M", adsCount: 1313, activeAds: 187, technology: "Next.js", country: "UK" },
    { name: "Lloyds Bank", url: "lloydsbank.com", category: "Finance", mrr: "$20.3M", reach: "784.8M", adsCount: 2575, activeAds: 603, technology: "Unknown", country: "UK" },
    { name: "MedExpress", url: "medexpress.co.uk", category: "HealthTech", mrr: "$33.5M", reach: "764.6M", adsCount: 5210, activeAds: 1722, technology: "Next.js", country: "UK" },
    { name: "Paramount+", url: "paramountplus.com", category: "Streaming", mrr: "$99.0M", reach: "658.9M", adsCount: 1100, activeAds: 204, technology: "Next.js", country: "UK" },
    { name: "OpenAI", url: "chatgpt.com", category: "AI Assistant", mrr: "$53.3M", reach: "357.2M", adsCount: 774, activeAds: 274, technology: "Express.js", country: "UK" },
    { name: "Samsung", url: "samsung.com", category: "Marketing", mrr: "$12.6M", reach: "351.2M", adsCount: 419, activeAds: 419, technology: "Unknown", country: "UK" },
  ],
  [
    { name: "Shoptemu", url: "temu.com", category: "E-commerce", mrr: "$160.2M", reach: "1.14B", adsCount: 78821, activeAds: 75480, technology: "Unknown", country: "UK" },
    { name: "Temu UK", url: "temu.com", category: "E-commerce", mrr: "$131.7M", reach: "880.3M", adsCount: 56854, activeAds: 56638, technology: "Unknown", country: "UK" },
    { name: "Argos", url: "argos.co.uk", category: "Retail Tech", mrr: "$106.9M", reach: "712.9M", adsCount: 624, activeAds: 50, technology: "Next.js", country: "UK" },
    { name: "Temu", url: "temu.com", category: "E-commerce", mrr: "$90.9M", reach: "648.9M", adsCount: 13112, activeAds: 11266, technology: "Unknown", country: "UK" },
    { name: "Three UK", url: "three.co.uk", category: "Telecom", mrr: "$17.3M", reach: "594.1M", adsCount: 2193, activeAds: 353, technology: "Unknown", country: "UK" },
    { name: "Temu Italia", url: "temu.com", category: "E-commerce", mrr: "$54.2M", reach: "484.3M", adsCount: 25414, activeAds: 14063, technology: "Unknown", country: "IT" },
    { name: "Lessie Fitness", url: "betterme-betterwoman.com", category: "Health & Fitness", mrr: "$31.6M", reach: "472.2M", adsCount: 13843, activeAds: 13637, technology: "Next.js", country: "Global" },
    { name: "American Express", url: "americanexpress.com", category: "Finance", mrr: "$13.1M", reach: "459.1M", adsCount: 1170, activeAds: 418, technology: "Express.js", country: "UK" },
    { name: "Meta Quest", url: "meta.com", category: "VR/AR Tech", mrr: "$54.6M", reach: "401.1M", adsCount: 603, activeAds: 50, technology: "Shopify", country: "UK" },
    { name: "BetterMe Men", url: "betterme-calisthenics.com", category: "Health & Fitness", mrr: "$77.4M", reach: "386.4M", adsCount: 9283, activeAds: 9237, technology: "Next.js", country: "Global" },
  ],
]

function SaaSCard({
  brand,
}: {
  brand: typeof saasRows[0][0]
}) {
  const adRatio = brand.activeAds / Math.max(brand.adsCount, 1)
  const adHealth = adRatio > 0.5 ? "oklch(0.70 0.18 150)" : adRatio > 0.2 ? "oklch(0.70 0.15 85)" : "oklch(0.55 0 0)"

  return (
    <div className="group relative flex-shrink-0 w-[300px] p-4 rounded-xl bg-[oklch(0.09_0.012_260)] border border-[oklch(0.16_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.4)] transition-all duration-300 hover:scale-[1.02] cursor-pointer">
      {/* Top row: favicon + name + category */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <img
            src={`https://www.google.com/s2/favicons?domain=${brand.url}&sz=64`}
            alt={`${brand.name} logo`}
            className="w-9 h-9 rounded-lg bg-[oklch(0.12_0.01_260)] object-contain shrink-0"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=1e293b&color=60a5fa&size=64&bold=true`
            }}
          />
          <div>
            <p className="text-sm font-semibold text-[oklch(0.95_0_0)] leading-tight">{brand.name}</p>
            <p className="text-xs text-[oklch(0.45_0_0)]">{brand.category}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 mt-1">
          <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-[oklch(0.12_0.01_260)] text-[oklch(0.50_0_0)] border border-[oklch(0.18_0.015_260)]">
            {brand.country}
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-[oklch(0.30_0_0)] group-hover:text-[oklch(0.62_0.19_260)] transition-colors" />
        </div>
      </div>

      {/* Revenue + Reach */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-[10px] text-[oklch(0.40_0_0)] uppercase tracking-wider mb-0.5">Receita Est.</p>
          <p className="text-base font-bold font-mono text-[oklch(0.97_0_0)]">{brand.mrr}</p>
        </div>
        <div>
          <p className="text-[10px] text-[oklch(0.40_0_0)] uppercase tracking-wider mb-0.5">Alcance Total</p>
          <p className="text-base font-bold font-mono text-[oklch(0.75_0.10_220)]">{brand.reach}</p>
        </div>
      </div>

      {/* Ads metrics bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <p className="text-[10px] text-[oklch(0.40_0_0)]">
            <Play className="w-2.5 h-2.5 inline mr-0.5" />
            {brand.activeAds.toLocaleString()} ativos / {brand.adsCount.toLocaleString()} total
          </p>
          <span className="text-[10px] font-mono" style={{ color: adHealth }}>
            {Math.round(adRatio * 100)}%
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[oklch(0.12_0.01_260)] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(adRatio * 100, 100)}%`, backgroundColor: adHealth }}
          />
        </div>
      </div>

      {/* Bottom row: tech + actions */}
      <div className="flex items-center justify-between pt-3 border-t border-[oklch(0.14_0.01_260)]">
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] bg-[oklch(0.62_0.19_260/0.1)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.2)]">
            <TrendingUp className="w-2 h-2" />
            {brand.technology}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-[oklch(0.12_0.01_260)] text-[oklch(0.60_0_0)] hover:text-[oklch(0.97_0_0)] border border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.30_0_0)] transition-colors flex items-center gap-1">
            <BarChart3 className="w-2.5 h-2.5" />
            Report
          </button>
          <button className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] hover:bg-[oklch(0.55_0.19_260)] transition-colors flex items-center gap-1">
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
    <section className="py-8 overflow-hidden" aria-label="SaaS brands discovered by MySAAS">
      <div className="space-y-4">
        {saasRows.map((row, rowIndex) => (
          <div key={rowIndex} className="relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex gap-4"
              animate={{ x: rowIndex === 0 ? [0, -3200] : [-3200, 0] }}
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
