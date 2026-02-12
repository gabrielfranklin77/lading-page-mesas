"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import {
  Eye,
  Bookmark,
  ExternalLink,
  Play,
  TrendingUp,
  BarChart3,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", label: "Todos" },
  { id: "b2c_saas", label: "B2C SaaS" },
  { id: "b2b_saas", label: "B2B SaaS" },
  { id: "content_media", label: "Media" },
  { id: "ecommerce_merchant", label: "E-commerce" },
]

const brands = [
  {
    id: "betterme-men",
    name: "BetterMe Men",
    initials: "BM",
    url: "betterme-calisthenics.com",
    color: "#7c3aed",
    score: 85,
    scoreLabel: "Muito Forte",
    description: "Planos de fitness personalizados para homens",
    tech: "Next.js",
    category: "b2c_saas",
    creativeUrl: "https://r2.proven-saas.com/ads/109468687259803_1460613349108976.mp4",
    creativeType: "video",
    adsCount: 9283,
    activeAds: 9237,
    inactiveAds: 46,
    reach: 386421696,
    mrr: "$5.2M",
    revenue: "$43.8M",
    categoryLabel: "Saúde e Fitness",
    categoryColor: "#ef4444",
    socialIcons: ["meta"],
    favicon: null,
  },
  {
    id: "medexpress",
    name: "MedExpress",
    initials: "M",
    url: "medexpress.co.uk",
    color: "#3b82f6",
    score: 85,
    scoreLabel: "Muito Forte",
    description: "Farmacia on-line para tratamentos medicos discretos",
    tech: "Next.js",
    category: "b2c_saas",
    creativeUrl: "https://r2.proven-saas.com/ads/101913568249744_1665435867562728.jpg",
    creativeType: "image",
    adsCount: 5210,
    activeAds: 1722,
    inactiveAds: 3488,
    reach: 764561587,
    mrr: "$33.4M",
    revenue: "$114.6M",
    categoryLabel: "Saúde e Fitness",
    categoryColor: "#ef4444",
    socialIcons: ["meta", "x", "linkedin"],
    favicon: "/brand-logos/medexpress.png",
  },
  {
    id: "lessie-fitness",
    name: "Lessie Fitness",
    initials: "LF",
    url: "betterme-betterwoman.com",
    color: "#ec4899",
    score: 90,
    scoreLabel: "Muito Forte",
    description: "Questionario de treino com peso corporal para fas de fitness",
    tech: "Next.js",
    category: "b2c_saas",
    creativeUrl: "https://r2.proven-saas.com/ads/116143894813499_705055635195944.mp4",
    creativeType: "video",
    adsCount: 13843,
    activeAds: 13637,
    inactiveAds: 206,
    reach: 472181796,
    mrr: "$31.5M",
    revenue: "$52.6M",
    categoryLabel: "Saúde e Fitness",
    categoryColor: "#ef4444",
    socialIcons: ["meta"],
    favicon: null,
  },
  {
    id: "sky",
    name: "Sky",
    initials: "SK",
    url: "sky.com",
    color: "#0ea5e9",
    score: 78,
    scoreLabel: "Forte",
    description: "Reward program for Sky customers",
    tech: "Next.js",
    category: "content_media",
    creativeUrl: "https://r2.proven-saas.com/ads/117230778296352_1419589842458538.mp4",
    creativeType: "video",
    adsCount: 3956,
    activeAds: 313,
    inactiveAds: 3643,
    reach: 1744221474,
    mrr: "$0",
    revenue: "$261.6M",
    categoryLabel: "Streaming",
    categoryColor: "#3b82f6",
    socialIcons: ["meta"],
    favicon: "/brand-logos/sky.png",
  },
  {
    id: "alibaba",
    name: "Alibaba.com",
    initials: "AL",
    url: "m.alibaba.com",
    color: "#f97316",
    score: 82,
    scoreLabel: "Muito Forte",
    description: "Marketplace B2B global para comercio entre empresas",
    tech: "Unknown",
    category: "b2b_saas",
    creativeUrl: "https://r2.proven-saas.com/ads/22437985072_1594120607967603.jpg",
    creativeType: "image",
    adsCount: 87966,
    activeAds: 27362,
    inactiveAds: 60604,
    reach: 1629450555,
    mrr: "$8.9M",
    revenue: "$180.2M",
    categoryLabel: "Marketplace B2B",
    categoryColor: "#f97316",
    socialIcons: ["meta"],
    favicon: "/brand-logos/alibaba.png",
  },
  {
    id: "disney-plus",
    name: "Disney+",
    initials: "D+",
    url: "disneyplus.com",
    color: "#1d4ed8",
    score: 75,
    scoreLabel: "Forte",
    description: "Streaming de filmes e series Disney, Marvel, Star Wars",
    tech: "Next.js",
    category: "content_media",
    creativeUrl: "https://r2.proven-saas.com/ads/469938973444635_1511075370271544.jpg",
    creativeType: "image",
    adsCount: 1313,
    activeAds: 187,
    inactiveAds: 1126,
    reach: 665637386,
    mrr: "$0",
    revenue: "$100M",
    categoryLabel: "Streaming",
    categoryColor: "#3b82f6",
    socialIcons: ["meta"],
    favicon: "/brand-logos/disney.png",
  },
]

function formatNumber(num: number): string {
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B`
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return num.toString()
}

function ScoreBadge({ score, label }: { score: number; label: string }) {
  const color =
    score >= 85
      ? "oklch(0.55 0.2 145)"
      : score >= 70
        ? "oklch(0.62 0.19 260)"
        : "oklch(0.70 0.15 85)"
  return (
    <div className="flex items-center gap-2">
      <div
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
        style={{ backgroundColor: `color-mix(in oklch, ${color} 20%, transparent)`, color }}
      >
        <TrendingUp className="w-3 h-3" />
        {score}
        <span className="font-medium opacity-80 text-[10px]">{label}</span>
      </div>
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full"
            style={{
              backgroundColor:
                i < Math.round(score / 20)
                  ? `color-mix(in oklch, ${color} 100%, transparent)`
                  : "oklch(0.2 0.01 260)",
            }}
          />
        ))}
      </div>
    </div>
  )
}

function BrandCard({ brand }: { brand: (typeof brands)[0] }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group rounded-2xl border border-[oklch(0.18_0.015_260)] bg-[oklch(0.09_0.01_260)] overflow-hidden hover:border-[oklch(0.25_0.03_260)] transition-all duration-300"
    >
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold text-[oklch(0.97_0_0)] relative overflow-hidden"
              style={{ backgroundColor: brand.color }}
            >
              {brand.favicon ? (
                <Image
                  src={brand.favicon || "/placeholder.svg"}
                  alt={brand.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              ) : (
                brand.initials
              )}
            </div>
            <div>
              <h3 className="font-bold text-[oklch(0.95_0_0)] text-base">{brand.name}</h3>
              <a
                href={`https://${brand.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[oklch(0.45_0_0)] hover:text-[oklch(0.62_0.19_260)] flex items-center gap-1 transition-colors"
              >
                {brand.url} <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {brand.socialIcons.map((icon) => (
              <div
                key={icon}
                className="w-7 h-7 rounded-full bg-[oklch(0.15_0.01_260)] flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[oklch(0.50_0_0)]">
                  {icon === "meta" && (
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                  )}
                  {icon === "x" && (
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  )}
                  {icon === "linkedin" && (
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  )}
                </svg>
              </div>
            ))}
          </div>
        </div>

        <ScoreBadge score={brand.score} label={brand.scoreLabel} />

        <p className="text-sm text-[oklch(0.50_0_0)] mt-3 leading-relaxed">{brand.description}</p>

        <div className="mt-2">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-medium bg-[oklch(0.15_0.01_260)] text-[oklch(0.60_0_0)] border border-[oklch(0.20_0.015_260)]">
            {brand.tech}
          </span>
        </div>
      </div>

      {/* Creative Preview */}
      <div className="relative mx-4 rounded-xl overflow-hidden bg-[oklch(0.06_0.01_260)] aspect-video group">
        {brand.creativeType === "video" ? (
          <div className="relative w-full h-full">
            <video
              src={brand.creativeUrl}
              className="w-full h-full object-cover"
              loop
              muted
              playsInline
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => {
                e.currentTarget.pause()
                e.currentTarget.currentTime = 0
              }}
            />
            <div className="absolute inset-0 bg-[oklch(0_0_0/0.4)] flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity pointer-events-none">
              <div className="w-14 h-14 rounded-full bg-[oklch(1_0_0/0.15)] backdrop-blur-sm flex items-center justify-center border border-[oklch(1_0_0/0.2)]">
                <Play className="w-6 h-6 text-[oklch(0.97_0_0)] ml-1" fill="currentColor" />
              </div>
            </div>
            <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-[oklch(0_0_0/0.6)] backdrop-blur-sm text-[10px] font-medium text-[oklch(0.90_0_0)] flex items-center gap-1">
              <Play className="w-2.5 h-2.5" fill="currentColor" />
              Video
            </div>
          </div>
        ) : (
          <Image
            src={brand.creativeUrl || "/placeholder.svg"}
            alt={`${brand.name} creative`}
            fill
            className="object-cover"
            unoptimized
          />
        )}
      </div>

      {/* Metrics bar */}
      <div className="mx-4 mt-3 flex items-center justify-between text-xs text-[oklch(0.50_0_0)]">
        <span className="font-medium text-[oklch(0.70_0_0)]">
          {formatNumber(brand.adsCount)} ads
        </span>
        <span className="flex items-center gap-1">
          <Eye className="w-3 h-3" />
          {formatNumber(brand.reach)}
        </span>
      </div>

      {/* Category Badge */}
      <div className="mx-4 mt-3">
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            backgroundColor: `color-mix(in oklch, ${brand.categoryColor} 15%, transparent)`,
            color: brand.categoryColor,
          }}
        >
          <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          {brand.categoryLabel}
        </span>
      </div>

      {/* MRR & Active/Inactive */}
      <div className="mx-4 mt-3 flex items-center justify-between">
        <span className="text-xs text-[oklch(0.40_0_0)] uppercase tracking-wider">MRR</span>
        <span className="text-sm font-bold text-[oklch(0.55_0.2_145)]">{brand.mrr}</span>
      </div>
      <div className="mx-4 mt-1 mb-4">
        <span className="text-xs text-[oklch(0.40_0_0)]">
          <span className="text-[oklch(0.55_0.2_145)]">{formatNumber(brand.activeAds)}</span>{" "}
          ativos /{" "}
          <span className="text-[oklch(0.50_0_0)]">{formatNumber(brand.inactiveAds)}</span>{" "}
          inativos
        </span>
      </div>

      {/* Footer actions */}
      <div className="border-t border-[oklch(0.15_0.01_260)] flex">
        <button
          type="button"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-medium text-[oklch(0.50_0_0)] hover:text-[oklch(0.62_0.19_260)] hover:bg-[oklch(0.10_0.015_260)] transition-all"
        >
          <Eye className="w-3.5 h-3.5" />
          Ver detalhes
        </button>
        <div className="w-px bg-[oklch(0.15_0.01_260)]" />
        <button
          type="button"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-medium text-[oklch(0.50_0_0)] hover:text-[oklch(0.62_0.19_260)] hover:bg-[oklch(0.10_0.015_260)] transition-all"
        >
          <Bookmark className="w-3.5 h-3.5" />
          Salvar
        </button>
      </div>
    </motion.div>
  )
}

export function CreativesShowcase() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered =
    activeCategory === "all"
      ? brands
      : brands.filter((b) => b.category === activeCategory)

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[oklch(0.62_0.19_260/0.03)] rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-[oklch(0.62_0.19_260)]" />
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[oklch(0.62_0.19_260)]">
              Sneak Peek
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-4 text-balance">
            Veja o que tem dentro.
          </h2>
          <p className="text-base sm:text-lg text-[oklch(0.50_0_0)] max-w-2xl mx-auto text-pretty">
            Navegue por marcas SaaS reais, analise criativos, filtre por categoria e descubra oportunidades — tudo em um unico dashboard.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] shadow-lg shadow-[oklch(0.62_0.19_260/0.25)]"
                  : "bg-[oklch(0.12_0.01_260)] text-[oklch(0.55_0_0)] border border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.25_0.02_260)] hover:text-[oklch(0.75_0_0)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-14"
        >
          <Button className="bg-[oklch(0.62_0.19_260)] hover:bg-[oklch(0.55_0.19_260)] text-[oklch(0.98_0_0)] rounded-full px-8 py-6 text-base font-medium gap-2 shadow-lg shadow-[oklch(0.62_0.19_260/0.25)]">
            Explorar 240.000+ SaaS
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
