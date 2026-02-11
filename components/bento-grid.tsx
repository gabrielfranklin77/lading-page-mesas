"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import {
  Search,
  ImageIcon,
  GitCompareArrows,
  TrendingUp,
  Brain,
  Star,
  Bell,
  BarChart3,
  Play,
  Eye,
  MousePointerClick,
  ArrowUpRight,
  Smartphone,
  Globe,
  Youtube,
  CheckCircle2,
  MessageSquare,
  Zap,
  ExternalLink,
  DollarSign,
  Target,
  Activity,
} from "lucide-react"

/* ── API Data (pulled from MySAAS API /api/brands) ──────── */
const API_BRANDS = [
  { name: "Shopify", url: "shopify.com", cat: "E-commerce", country: "UK", rev: 99000000, ads: 812, activeAds: 186, tech: "React", score: 72 },
  { name: "OpenAI", url: "openai.com", cat: "B2C SaaS", country: "UK", rev: 53300000, ads: 774, activeAds: 289, tech: "Next.js", score: 84 },
  { name: "Disney+", url: "disneyplus.com", cat: "Content & Media", country: "UK", rev: 100000000, ads: 1313, activeAds: 410, tech: "React", score: 68 },
  { name: "Samsung", url: "samsung.com", cat: "B2B SaaS", country: "UK", rev: 52700000, ads: 419, activeAds: 127, tech: "Vue.js", score: 61 },
  { name: "American Express", url: "americanexpress.com", cat: "B2C SaaS", country: "UK", rev: 68900000, ads: 1170, activeAds: 345, tech: "React", score: 55 },
  { name: "Paramount+", url: "paramountplus.com", cat: "Content & Media", country: "UK", rev: 99000000, ads: 1100, activeAds: 380, tech: "Next.js", score: 71 },
  { name: "Sky", url: "sky.com", cat: "Content & Media", country: "UK", rev: 261633225, ads: 3956, activeAds: 313, tech: "Next.js", score: 45 },
  { name: "Meta Quest", url: "meta.com", cat: "Hardware & VR", country: "UK", rev: 54600000, ads: 603, activeAds: 198, tech: "React", score: 63 },
]

function formatRevenue(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

function getFavicon(url: string) {
  return `https://www.google.com/s2/favicons?domain=${url}&sz=64`
}

/* ── Animation ─────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

/* ── 1. SEARCH UI (col-span-2) ─────────────────────────── */
function SearchUI() {
  const brands = API_BRANDS.slice(0, 5)
  const [highlighted, setHighlighted] = useState(0)
  const [searchText, setSearchText] = useState("")
  const searchTerms = ["Shopify", "OpenAI", "Disney"]

  useEffect(() => {
    const t = setInterval(() => setHighlighted((p) => (p + 1) % brands.length), 2400)
    return () => clearInterval(t)
  }, [brands.length])

  useEffect(() => {
    let termIdx = 0
    let charIdx = 0
    let deleting = false
    const interval = setInterval(() => {
      const term = searchTerms[termIdx]
      if (!deleting) {
        charIdx++
        setSearchText(term.slice(0, charIdx))
        if (charIdx === term.length) {
          deleting = true
          setTimeout(() => {}, 1200)
        }
      } else {
        charIdx--
        setSearchText(term.slice(0, charIdx))
        if (charIdx === 0) {
          deleting = false
          termIdx = (termIdx + 1) % searchTerms.length
        }
      }
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      {/* Search bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[oklch(0.14_0.01_260)]">
        <Search className="w-3.5 h-3.5 text-[oklch(0.62_0.19_260)]" />
        <span className="text-xs text-[oklch(0.55_0_0)] flex-1">
          {searchText}<span className="animate-pulse text-[oklch(0.62_0.19_260)]">|</span>
        </span>
        <span className="text-[9px] px-2 py-0.5 bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] rounded-full text-[oklch(0.62_0.19_260)] font-mono font-medium">240K+ marcas</span>
      </div>
      {/* Column headers */}
      <div className="grid grid-cols-[1fr_80px_70px_50px] px-4 py-1.5 text-[8px] text-[oklch(0.35_0_0)] uppercase tracking-widest border-b border-[oklch(0.10_0.008_260)]">
        <span>Marca</span><span className="text-right">Receita</span><span className="text-right">Ads</span><span className="text-right">Score</span>
      </div>
      {/* Rows */}
      {brands.map((b, i) => (
        <motion.div
          key={b.name}
          animate={{ backgroundColor: i === highlighted ? "oklch(0.62 0.19 260 / 0.06)" : "transparent" }}
          className="grid grid-cols-[1fr_80px_70px_50px] items-center px-4 py-2 border-b border-[oklch(0.09_0.008_260)] last:border-b-0 cursor-pointer hover:bg-[oklch(0.62_0.19_260/0.03)] transition-colors"
        >
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getFavicon(b.url) || "/placeholder.svg"} alt={b.name} className="w-5 h-5 rounded" />
            <div>
              <p className="text-[11px] font-semibold text-[oklch(0.92_0_0)] leading-tight">{b.name}</p>
              <p className="text-[8px] text-[oklch(0.40_0_0)]">{b.cat}</p>
            </div>
          </div>
          <p className="text-[11px] font-mono text-[oklch(0.92_0_0)] text-right">{formatRevenue(b.rev)}</p>
          <div className="text-right">
            <span className="text-[10px] font-mono text-[oklch(0.62_0.19_260)]">{b.activeAds}</span>
            <span className="text-[8px] text-[oklch(0.30_0_0)]">/{b.ads}</span>
          </div>
          <div className="flex justify-end">
            <span className={`text-[9px] font-bold w-7 text-center py-0.5 rounded ${
              b.score >= 80 ? "bg-[oklch(0.70_0.18_150/0.15)] text-[oklch(0.70_0.18_150)]"
              : b.score >= 65 ? "bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)]"
              : "bg-[oklch(0.55_0.12_85/0.15)] text-[oklch(0.65_0.12_85)]"
            }`}>{b.score}</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

/* ── 2. AD GALLERY UI ──────────────────────────────────── */
function AdsGalleryUI() {
  const [activeAd, setActiveAd] = useState(0)
  const ads = [
    { brand: "OpenAI", url: "openai.com", format: "Video", impressions: "12.4M", ctr: "4.2%", spend: "$89.3K", status: "Ativo", days: 47 },
    { brand: "Shopify", url: "shopify.com", format: "Carousel", impressions: "8.1M", ctr: "3.8%", spend: "$52.1K", status: "Ativo", days: 32 },
    { brand: "Disney+", url: "disneyplus.com", format: "Static", impressions: "5.6M", ctr: "2.1%", spend: "$31.7K", status: "Pausado", days: 15 },
  ]

  useEffect(() => {
    const t = setInterval(() => setActiveAd((p) => (p + 1) % ads.length), 3500)
    return () => clearInterval(t)
  }, [ads.length])

  const ad = ads[activeAd]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      {/* Ad preview */}
      <div className="relative h-28 bg-gradient-to-br from-[oklch(0.10_0.02_260)] to-[oklch(0.06_0.01_240)] flex items-center justify-center border-b border-[oklch(0.14_0.01_260)]">
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-[oklch(0.62_0.19_260/0.08)] border border-[oklch(0.62_0.19_260/0.2)] flex items-center justify-center">
            <Play className="w-5 h-5 text-[oklch(0.62_0.19_260)]" />
          </div>
          <span className="text-[9px] text-[oklch(0.40_0_0)]">{ad.format} Ad</span>
        </div>
        {/* Status badge */}
        <div className="absolute top-2 right-2">
          <span className={`text-[8px] px-2 py-0.5 rounded-full font-medium ${
            ad.status === "Ativo" ? "bg-[oklch(0.70_0.18_150/0.15)] text-[oklch(0.70_0.18_150)]" : "bg-[oklch(0.55_0.12_85/0.15)] text-[oklch(0.65_0.12_85)]"
          }`}>{ad.status}</span>
        </div>
        {/* Brand */}
        <div className="absolute top-2 left-2 flex items-center gap-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={getFavicon(ad.url) || "/placeholder.svg"} alt={ad.brand} className="w-4 h-4 rounded" />
          <span className="text-[9px] font-medium text-[oklch(0.75_0_0)]">{ad.brand}</span>
        </div>
        {/* Duration */}
        <div className="absolute bottom-2 right-2">
          <span className="text-[8px] text-[oklch(0.35_0_0)] font-mono">{ad.days} dias ativo</span>
        </div>
      </div>
      {/* Metrics */}
      <div className="grid grid-cols-3 divide-x divide-[oklch(0.10_0.008_260)]">
        {[
          { icon: Eye, label: "Impressoes", val: ad.impressions },
          { icon: MousePointerClick, label: "CTR", val: ad.ctr },
          { icon: DollarSign, label: "Gasto Est.", val: ad.spend },
        ].map((m) => (
          <div key={m.label} className="px-3 py-2.5 text-center">
            <m.icon className="w-3 h-3 text-[oklch(0.40_0_0)] mx-auto mb-1" />
            <p className="text-[11px] font-mono font-semibold text-[oklch(0.92_0_0)]">{m.val}</p>
            <p className="text-[7px] text-[oklch(0.35_0_0)] uppercase tracking-widest mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>
      {/* Pagination dots */}
      <div className="flex justify-center gap-1.5 py-2 border-t border-[oklch(0.10_0.008_260)]">
        {ads.map((_, i) => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === activeAd ? "bg-[oklch(0.62_0.19_260)] w-4" : "bg-[oklch(0.20_0.01_260)]"}`} />
        ))}
      </div>
    </div>
  )
}

/* ── 3. ATLAS AI CHAT ──────────────────────────────────── */
function AtlasAIUI() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600)
    const t2 = setTimeout(() => setPhase(2), 1800)
    const t3 = setTimeout(() => setPhase(3), 3400)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <div className="w-5 h-5 rounded-full bg-[oklch(0.62_0.19_260/0.2)] flex items-center justify-center">
          <Brain className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        </div>
        <span className="text-[10px] font-semibold text-[oklch(0.80_0_0)]">ATLAS</span>
        <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-[oklch(0.62_0.19_260/0.1)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.2)]">Modo Estrategico</span>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.70_0.18_150)] pulse-glow" />
          <span className="text-[7px] text-[oklch(0.70_0.18_150)]">Online</span>
        </div>
      </div>
      {/* Messages */}
      <div className="p-3 space-y-2.5 min-h-[100px]">
        {phase >= 1 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
            <div className="max-w-[80%] px-3 py-2 rounded-xl rounded-br-sm bg-[oklch(0.62_0.19_260/0.12)] border border-[oklch(0.62_0.19_260/0.15)] text-[9px] text-[oklch(0.88_0_0)] leading-relaxed">
              Analise o Shopify como oportunidade de SaaS
            </div>
          </motion.div>
        )}
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
            <div className="max-w-[90%] px-3 py-2 rounded-xl rounded-bl-sm bg-[oklch(0.10_0.01_260)] border border-[oklch(0.16_0.015_260)] text-[9px] text-[oklch(0.70_0_0)] leading-relaxed">
              <p className="font-semibold text-[oklch(0.62_0.19_260)] mb-1">Shopify - Score: 72/100</p>
              Receita estimada: $99M. 812 anuncios rastreados (186 ativos). Mercado saturado mas com oportunidades em nichos verticais.
            </div>
          </motion.div>
        )}
        {phase >= 3 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
            <div className="max-w-[90%] px-3 py-2 rounded-xl rounded-bl-sm bg-[oklch(0.10_0.01_260)] border border-[oklch(0.62_0.19_260/0.12)] text-[9px] text-[oklch(0.70_0_0)] leading-relaxed">
              <p className="font-semibold text-[oklch(0.75_0.15_85)] mb-1">Recomendacao</p>
              Foque em Shopify Apps para nichos de dropshipping de nicho. CPA medio $34. ROI esperado 4.2x.
            </div>
          </motion.div>
        )}
        {phase < 2 && (
          <div className="flex gap-1 px-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" style={{ animationDelay: "0.15s" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" style={{ animationDelay: "0.3s" }} />
          </div>
        )}
      </div>
      {/* Input */}
      <div className="flex items-center gap-2 px-3 py-2 border-t border-[oklch(0.14_0.01_260)]">
        <MessageSquare className="w-3 h-3 text-[oklch(0.30_0_0)]" />
        <span className="text-[9px] text-[oklch(0.30_0_0)]">Pergunte ao ATLAS sobre qualquer SaaS...</span>
        <div className="ml-auto">
          <ArrowUpRight className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        </div>
      </div>
    </div>
  )
}

/* ── 4. COMPARE UI ─────────────────────────────────────── */
function CompareUI() {
  const brands = [
    { ...API_BRANDS[0], growth: "+14%", convRate: "3.2%" },
    { ...API_BRANDS[1], growth: "+38%", convRate: "5.7%" },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      {/* Header */}
      <div className="flex items-center justify-center gap-6 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        {brands.map((b, i) => (
          <div key={b.name} className="flex items-center gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getFavicon(b.url) || "/placeholder.svg"} alt={b.name} className="w-4 h-4 rounded" />
            <span className="text-[10px] font-semibold text-[oklch(0.88_0_0)]">{b.name}</span>
            {i === 0 && <span className="text-[8px] text-[oklch(0.30_0_0)] mx-2">vs</span>}
          </div>
        ))}
      </div>
      {/* Comparison rows */}
      <div className="divide-y divide-[oklch(0.09_0.008_260)]">
        {[
          { label: "Receita Est.", vals: brands.map(b => formatRevenue(b.rev)) },
          { label: "Ads Ativos", vals: brands.map(b => `${b.activeAds}`) },
          { label: "Total Ads", vals: brands.map(b => `${b.ads}`) },
          { label: "Growth", vals: brands.map(b => b.growth) },
          { label: "Score", vals: brands.map(b => `${b.score}/100`) },
        ].map((row) => (
          <div key={row.label} className="grid grid-cols-[1fr_70px_70px] items-center px-3 py-1.5">
            <span className="text-[8px] text-[oklch(0.40_0_0)] uppercase tracking-wide">{row.label}</span>
            {row.vals.map((v, i) => (
              <span key={i} className={`text-[10px] font-mono text-center ${
                row.label === "Score" && i === 1 ? "text-[oklch(0.62_0.19_260)] font-bold" : "text-[oklch(0.80_0_0)]"
              }`}>{v}</span>
            ))}
          </div>
        ))}
      </div>
      {/* Winner */}
      <div className="px-3 py-2 border-t border-[oklch(0.14_0.01_260)] flex items-center justify-center gap-1.5 bg-[oklch(0.62_0.19_260/0.04)]">
        <Target className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        <span className="text-[9px] text-[oklch(0.62_0.19_260)] font-medium">OpenAI tem maior potencial (Score 84)</span>
      </div>
    </div>
  )
}

/* ── 5. TRENDS DASHBOARD (col-span-2) ──────────────────── */
function TrendsDashboardUI() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const categories = [
    { name: "B2C SaaS", count: "89.2K", pct: 88, color: "oklch(0.62 0.19 260)" },
    { name: "Content & Media", count: "45.1K", pct: 72, color: "oklch(0.70 0.15 200)" },
    { name: "E-commerce", count: "38.7K", pct: 62, color: "oklch(0.65 0.12 85)" },
    { name: "B2B SaaS", count: "31.4K", pct: 50, color: "oklch(0.60 0.15 140)" },
    { name: "FinTech", count: "22.8K", pct: 36, color: "oklch(0.55 0.12 300)" },
  ]

  const topBrands = API_BRANDS.slice(0, 4).sort((a, b) => b.activeAds - a.activeAds)

  return (
    <div ref={ref} className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      {/* KPIs */}
      <div className="grid grid-cols-4 divide-x divide-[oklch(0.10_0.008_260)] border-b border-[oklch(0.10_0.008_260)]">
        {[
          { label: "Marcas", val: "240K+", change: "+2.3K" },
          { label: "Ads Rastreados", val: "1.2M", change: "+48K" },
          { label: "Paises", val: "190+", change: "" },
          { label: "Receita Total", val: "$4.2B", change: "+$180M" },
        ].map((kpi) => (
          <div key={kpi.label} className="px-3 py-2.5 text-center">
            <p className="text-sm font-mono font-bold text-[oklch(0.97_0_0)]">{kpi.val}</p>
            <p className="text-[7px] text-[oklch(0.35_0_0)] uppercase tracking-widest">{kpi.label}</p>
            {kpi.change && <p className="text-[7px] text-[oklch(0.70_0.18_150)] font-mono mt-0.5">{kpi.change} este mes</p>}
          </div>
        ))}
      </div>
      {/* Two column layout */}
      <div className="grid grid-cols-2 divide-x divide-[oklch(0.10_0.008_260)]">
        {/* Category bars */}
        <div className="p-3 space-y-2">
          <p className="text-[8px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-2">Por Categoria</p>
          {categories.map((c, i) => (
            <div key={c.name}>
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[9px] text-[oklch(0.65_0_0)]">{c.name}</span>
                <span className="text-[8px] font-mono text-[oklch(0.50_0_0)]">{c.count}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[oklch(0.10_0.008_260)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${c.pct}%` } : {}}
                  transition={{ duration: 1, delay: i * 0.12, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: c.color }}
                />
              </div>
            </div>
          ))}
        </div>
        {/* Top brands by active ads */}
        <div className="p-3">
          <p className="text-[8px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-2">Mais Ativas</p>
          <div className="space-y-2">
            {topBrands.map((b, i) => (
              <div key={b.name} className="flex items-center gap-2">
                <span className="text-[9px] font-mono text-[oklch(0.35_0_0)] w-3">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={getFavicon(b.url) || "/placeholder.svg"} alt={b.name} className="w-4 h-4 rounded" />
                <span className="text-[9px] text-[oklch(0.75_0_0)] flex-1">{b.name}</span>
                <span className="text-[9px] font-mono text-[oklch(0.62_0.19_260)]">{b.activeAds}</span>
                <span className="text-[7px] text-[oklch(0.30_0_0)]">ads</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── 6. EDITOR'S PICKS ─────────────────────────────────── */
function EditorPicksUI() {
  const picks = [
    { name: "OpenAI", url: "openai.com", cat: "AI / B2C SaaS", rev: "$53.3M", verdict: "Oportunidade Forte", score: 84 },
    { name: "Paramount+", url: "paramountplus.com", cat: "Streaming", rev: "$99M", verdict: "Alto Potencial", score: 71 },
    { name: "Meta Quest", url: "meta.com", cat: "VR / Hardware", rev: "$54.6M", verdict: "Nicho Emergente", score: 63 },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <Star className="w-3 h-3 text-[oklch(0.75_0.15_85)]" />
        <span className="text-[10px] font-semibold text-[oklch(0.80_0_0)]">Picks de Hoje</span>
        <div className="ml-auto flex gap-1">
          {["Ontem", "Hoje", "Amanha"].map((d, i) => (
            <span key={d} className={`text-[7px] px-1.5 py-0.5 rounded-full cursor-pointer transition-colors ${i === 1 ? "bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.2)]" : "bg-[oklch(0.10_0.008_260)] text-[oklch(0.35_0_0)]"}`}>{d}</span>
          ))}
        </div>
      </div>
      <div className="divide-y divide-[oklch(0.09_0.008_260)]">
        {picks.map((p) => (
          <div key={p.name} className="flex items-center gap-2.5 px-3 py-2.5 hover:bg-[oklch(0.62_0.19_260/0.03)] transition-colors cursor-pointer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getFavicon(p.url) || "/placeholder.svg"} alt={p.name} className="w-6 h-6 rounded" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-[10px] font-semibold text-[oklch(0.92_0_0)]">{p.name}</p>
                <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-[oklch(0.70_0.18_150/0.12)] text-[oklch(0.70_0.18_150)] border border-[oklch(0.70_0.18_150/0.15)]">{p.verdict}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[8px] text-[oklch(0.40_0_0)]">{p.cat}</p>
                <span className="text-[8px] text-[oklch(0.30_0_0)]">-</span>
                <p className="text-[8px] font-mono text-[oklch(0.55_0_0)]">{p.rev}/mo</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[9px] font-bold text-[oklch(0.62_0.19_260)]">{p.score}</span>
              <ExternalLink className="w-3 h-3 text-[oklch(0.30_0_0)]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 7. DETAILED ANALYSIS ──────────────────────────────── */
function AnalysisUI() {
  const brand = API_BRANDS[0] // Shopify
  const channels = [
    { icon: Globe, label: "Google Ads", val: "186 ativos", active: true },
    { icon: Youtube, label: "YouTube Ads", val: "43 criativos", active: true },
    { icon: Smartphone, label: "App Store", val: "Rank #3", active: true },
    { icon: Play, label: "Google Play", val: "Rank #7", active: true },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      {/* Brand header */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-[oklch(0.14_0.01_260)] bg-[oklch(0.08_0.01_260)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={getFavicon(brand.url) || "/placeholder.svg"} alt={brand.name} className="w-5 h-5 rounded" />
        <div className="flex-1">
          <span className="text-[10px] font-semibold text-[oklch(0.88_0_0)]">{brand.name}</span>
          <span className="text-[8px] text-[oklch(0.40_0_0)] ml-1.5">{brand.cat}</span>
        </div>
        <span className="text-[10px] font-mono font-bold text-[oklch(0.92_0_0)]">{formatRevenue(brand.rev)}</span>
      </div>
      {/* Quick stats */}
      <div className="grid grid-cols-3 divide-x divide-[oklch(0.10_0.008_260)] border-b border-[oklch(0.10_0.008_260)]">
        {[
          { label: "Score", val: `${brand.score}/100` },
          { label: "Ads Ativos", val: `${brand.activeAds}` },
          { label: "Tech", val: brand.tech },
        ].map((s) => (
          <div key={s.label} className="px-2.5 py-1.5 text-center">
            <p className="text-[10px] font-mono text-[oklch(0.88_0_0)]">{s.val}</p>
            <p className="text-[7px] text-[oklch(0.30_0_0)] uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>
      {/* Data channels */}
      <div className="p-3 space-y-2">
        {channels.map((ch) => (
          <div key={ch.label} className="flex items-center gap-2">
            <ch.icon className="w-3 h-3 text-[oklch(0.40_0_0)] shrink-0" />
            <span className="text-[9px] text-[oklch(0.55_0_0)] flex-1">{ch.label}</span>
            <span className="text-[9px] font-mono text-[oklch(0.75_0_0)]">{ch.val}</span>
            <CheckCircle2 className="w-3 h-3 text-[oklch(0.70_0.18_150)]" />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 8. ALERTS ─────────────────────────────────────────── */
function AlertsUI() {
  const alerts = [
    { brand: "OpenAI", url: "openai.com", event: "12 novos criativos detectados", time: "2m", type: "new" },
    { brand: "Shopify", url: "shopify.com", event: "MRR atualizado: +$4.2M", time: "18m", type: "update" },
    { brand: "Disney+", url: "disneyplus.com", event: "Campanha retomada apos pausa", time: "1h", type: "resume" },
    { brand: "Samsung", url: "samsung.com", event: "Score subiu de 55 para 61", time: "3h", type: "score" },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <Bell className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        <span className="text-[10px] font-semibold text-[oklch(0.80_0_0)]">Feed de Alertas</span>
        <span className="ml-auto text-[8px] px-1.5 py-0.5 rounded-full bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)] font-mono font-medium border border-[oklch(0.62_0.19_260/0.2)]">{alerts.length}</span>
      </div>
      <div className="divide-y divide-[oklch(0.09_0.008_260)]">
        {alerts.map((a) => (
          <div key={a.event} className="flex items-center gap-2.5 px-3 py-2 hover:bg-[oklch(0.62_0.19_260/0.02)] transition-colors cursor-pointer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getFavicon(a.url) || "/placeholder.svg"} alt={a.brand} className="w-4 h-4 rounded" />
            <div className="flex-1 min-w-0">
              <p className="text-[9px] text-[oklch(0.80_0_0)]">
                <span className="font-semibold">{a.brand}</span>
                <span className="text-[oklch(0.50_0_0)]"> - {a.event}</span>
              </p>
            </div>
            <span className="text-[7px] text-[oklch(0.30_0_0)] font-mono shrink-0">{a.time}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] shrink-0 pulse-glow" />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Features Config ───────────────────────────────────── */
const features = [
  { icon: Search, title: "Pesquisa de Marcas", desc: "Busque entre 240K+ marcas SaaS por nome, categoria ou pais. Dados completos de receita, MRR e gastos com ads.", span: "md:col-span-2", Visual: SearchUI },
  { icon: ImageIcon, title: "Galeria de Criativos", desc: "Visualize anuncios ativos do Facebook/Meta com metricas de performance, filtros por formato e status.", span: "", Visual: AdsGalleryUI },
  { icon: Brain, title: "ATLAS - IA Estrategica", desc: "Assistente com onboarding personalizado, 4 modos de operacao e insights em portugues baseados no seu perfil.", span: "", Visual: AtlasAIUI },
  { icon: GitCompareArrows, title: "Comparacao de Marcas", desc: "Compare ate 4 marcas lado a lado com metricas de desempenho e AI Opportunity Score.", span: "", Visual: CompareUI },
  { icon: TrendingUp, title: "Painel de Tendencias", desc: "KPIs agregados do mercado, graficos por categorias e ranking das marcas mais ativas.", span: "md:col-span-2", Visual: TrendsDashboardUI },
  { icon: Star, title: "Escolhas do Editor", desc: "Curadoria diaria automatizada de micro-SaaS B2C com analise gerada por IA, pontos fortes e estrategias.", span: "", Visual: EditorPicksUI },
  { icon: BarChart3, title: "Analise Detalhada", desc: "Headlines, CTAs, timeline de campanhas e dados do Google Ads, YouTube, App Store e Google Play.", span: "", Visual: AnalysisUI },
  { icon: Bell, title: "Sistema de Alertas", desc: "Monitoramento de marcas favoritas com feed de atividades e insights de mercado em tempo real.", span: "", Visual: AlertsUI },
]

export function BentoGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] mb-6">
            <Activity className="w-3.5 h-3.5 text-[oklch(0.62_0.19_260)]" />
            <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">Funcionalidades</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-4 text-balance" style={{ fontFamily: "var(--font-sans)" }}>
            Tudo que voce precisa para
            <br />
            <span className="gradient-text">dominar o mercado SaaS</span>
          </h2>
          <p className="text-[oklch(0.55_0_0)] max-w-2xl mx-auto text-lg leading-relaxed">
            Da descoberta a execucao. Ferramentas poderosas de inteligencia competitiva
            que transformam dados em oportunidades reais.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon
            const Visual = feature.Visual
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={`group relative p-5 rounded-2xl bg-[oklch(0.09_0.012_260)] border border-[oklch(0.16_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.3)] transition-all duration-300 overflow-hidden ${feature.span}`}
              >
                <div className="absolute inset-0 bg-[oklch(0.62_0.19_260/0.02)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.15)]">
                      <Icon className="w-4 h-4 text-[oklch(0.62_0.19_260)]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-base font-semibold text-[oklch(0.97_0_0)] leading-tight">{feature.title}</h3>
                  </div>
                  <p className="text-[oklch(0.50_0_0)] text-sm leading-relaxed">{feature.desc}</p>
                  <Visual />
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
