"use client"

import { motion } from "framer-motion"
import { TrendingUp, ExternalLink, Zap, Globe, Smartphone, Play } from "lucide-react"

const saasRows = [
  [
    { name: "FacelessReels", category: "AI Video", mrr: "$3.5M", growth: "+34%", score: 92, color: "oklch(0.62 0.19 260)", hasApp: true, hasAds: true },
    { name: "Calendly", category: "Scheduling", mrr: "$23.4M", growth: "+12%", score: 78, color: "oklch(0.65 0.18 200)", hasApp: true, hasAds: true },
    { name: "Notion", category: "Productivity", mrr: "$18.7M", growth: "+8%", score: 71, color: "oklch(0.55 0.12 260)", hasApp: true, hasAds: false },
    { name: "Loom", category: "Video SaaS", mrr: "$9.2M", growth: "+22%", score: 85, color: "oklch(0.65 0.20 280)", hasApp: true, hasAds: true },
    { name: "Instantly.ai", category: "CRM Sales", mrr: "$214K", growth: "+67%", score: 94, color: "oklch(0.62 0.19 260)", hasApp: false, hasAds: true },
    { name: "Enhancv", category: "AI Resume", mrr: "$655K", growth: "+18%", score: 81, color: "oklch(0.70 0.15 160)", hasApp: false, hasAds: true },
    { name: "Thriva", category: "HealthTech", mrr: "$4.0M", growth: "+15%", score: 76, color: "oklch(0.60 0.15 140)", hasApp: true, hasAds: true },
    { name: "AutoShorts.ai", category: "AI Video", mrr: "$840K", growth: "+89%", score: 96, color: "oklch(0.62 0.19 260)", hasApp: false, hasAds: true },
  ],
  [
    { name: "Opinly", category: "Analytics", mrr: "$394K", growth: "+41%", score: 88, color: "oklch(0.55 0.18 200)", hasApp: false, hasAds: true },
    { name: "Fyxer AI", category: "AI Email", mrr: "$839K", growth: "+56%", score: 91, color: "oklch(0.62 0.19 260)", hasApp: false, hasAds: true },
    { name: "Skycop", category: "LegalTech", mrr: "$2.7M", growth: "+9%", score: 69, color: "oklch(0.50 0.12 260)", hasApp: true, hasAds: true },
    { name: "AirHelp", category: "Travel", mrr: "$1.8M", growth: "+11%", score: 73, color: "oklch(0.60 0.16 220)", hasApp: true, hasAds: true },
    { name: "Filterly", category: "AI App", mrr: "$2.7M", growth: "+45%", score: 90, color: "oklch(0.65 0.20 280)", hasApp: true, hasAds: true },
    { name: "Pic-Time", category: "Photo SaaS", mrr: "$387K", growth: "+23%", score: 82, color: "oklch(0.58 0.14 160)", hasApp: false, hasAds: true },
    { name: "RatePunk", category: "Travel Tech", mrr: "$1.7M", growth: "+19%", score: 77, color: "oklch(0.60 0.15 200)", hasApp: true, hasAds: false },
    { name: "Headway", category: "EdTech", mrr: "$1.3M", growth: "+28%", score: 84, color: "oklch(0.62 0.19 260)", hasApp: true, hasAds: true },
  ],
]

function MiniSparkline({ color }: { color: string }) {
  const points = [
    { x: 0, y: 18 },
    { x: 8, y: 14 },
    { x: 16, y: 16 },
    { x: 24, y: 10 },
    { x: 32, y: 12 },
    { x: 40, y: 6 },
    { x: 48, y: 4 },
  ]
  const d = points.reduce((acc, p, i) => (i === 0 ? `M${p.x},${p.y}` : `${acc} L${p.x},${p.y}`), "")
  return (
    <svg viewBox="0 0 48 22" className="w-12 h-5" aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function SaaSCard({
  brand,
}: {
  brand: {
    name: string
    category: string
    mrr: string
    growth: string
    score: number
    color: string
    hasApp: boolean
    hasAds: boolean
  }
}) {
  const scoreColor =
    brand.score >= 90
      ? "oklch(0.70 0.18 150)"
      : brand.score >= 80
        ? "oklch(0.62 0.19 260)"
        : brand.score >= 70
          ? "oklch(0.70 0.15 85)"
          : "oklch(0.55 0 0)"

  return (
    <div className="group relative flex-shrink-0 w-[280px] p-4 rounded-xl bg-[oklch(0.09_0.012_260)] border border-[oklch(0.16_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.4)] transition-all duration-300 hover:scale-[1.03] cursor-pointer">
      {/* Top row: logo + name + category */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold text-[oklch(0.98_0_0)] shrink-0"
            style={{ backgroundColor: `${brand.color}` }}
          >
            {brand.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-[oklch(0.95_0_0)] leading-tight">{brand.name}</p>
            <p className="text-xs text-[oklch(0.45_0_0)]">{brand.category}</p>
          </div>
        </div>
        <ExternalLink className="w-3.5 h-3.5 text-[oklch(0.30_0_0)] group-hover:text-[oklch(0.62_0.19_260)] transition-colors shrink-0 mt-1" />
      </div>

      {/* MRR + growth */}
      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-xs text-[oklch(0.40_0_0)] mb-0.5">MRR Estimado</p>
          <p className="text-lg font-bold font-mono text-[oklch(0.97_0_0)]">{brand.mrr}<span className="text-xs text-[oklch(0.40_0_0)] font-normal">/mo</span></p>
        </div>
        <div className="flex items-center gap-1.5">
          <MiniSparkline color={brand.color} />
          <span className="text-xs font-medium text-[oklch(0.70_0.18_150)]">
            <TrendingUp className="w-3 h-3 inline mr-0.5" />
            {brand.growth}
          </span>
        </div>
      </div>

      {/* Bottom row: score + badges + action */}
      <div className="flex items-center justify-between pt-3 border-t border-[oklch(0.14_0.01_260)]">
        <div className="flex items-center gap-2">
          {/* Opportunity Score */}
          <div className="flex items-center gap-1.5">
            <div className="relative w-6 h-6">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="14" fill="none" stroke="oklch(0.14 0.01 260)" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke={scoreColor}
                  strokeWidth="3"
                  strokeDasharray={`${(brand.score / 100) * 88} 88`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[7px] font-bold" style={{ color: scoreColor }}>
                {brand.score}
              </span>
            </div>
          </div>

          {/* Feature badges */}
          <div className="flex items-center gap-1">
            {brand.hasAds && (
              <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] bg-[oklch(0.62_0.19_260/0.1)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.2)]">
                <Play className="w-2 h-2" />
                Ads
              </span>
            )}
            {brand.hasApp && (
              <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] bg-[oklch(0.65_0.18_150/0.1)] text-[oklch(0.65_0.18_150)] border border-[oklch(0.65_0.18_150/0.2)]">
                <Smartphone className="w-2 h-2" />
                App
              </span>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5">
          <button className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-[oklch(0.12_0.01_260)] text-[oklch(0.60_0_0)] hover:text-[oklch(0.97_0_0)] border border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.30_0_0)] transition-colors flex items-center gap-1">
            <Globe className="w-2.5 h-2.5" />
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
    <section className="py-8 overflow-hidden">
      <div className="space-y-4">
        {saasRows.map((row, rowIndex) => (
          <div key={rowIndex} className="relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex gap-4"
              animate={{ x: rowIndex === 0 ? [0, -2400] : [-2400, 0] }}
              transition={{
                x: {
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                  duration: rowIndex === 0 ? 60 : 70,
                  ease: "linear",
                },
              }}
            >
              {/* Double the cards for seamless loop */}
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
