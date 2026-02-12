"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import {
  Search, ImageIcon, GitCompareArrows, TrendingUp, Brain, Star, Bell, BarChart3,
  Play, Eye, MousePointerClick, ArrowUpRight, Smartphone, Globe, Youtube,
  CheckCircle2, MessageSquare, Zap, ExternalLink, DollarSign, Target, Activity,
  Users, MapPin, Clock, Flame, Calendar,
} from "lucide-react"

/* ── Real API Data from /api/brands (sorted by revenue) ── */
const API_BRANDS = [
  { name: "Sky", url: "sky.com", cat: "Content & Media", country: "UK", rev: 261633225, mrr: 0, ads: 3956, activeAds: 313, inactiveAds: 3643, reach: 1744221474, adSpend: 174422150, tech: "Next.js", score: 2, duration: 211, desc: "Reward program for Sky customers", angle: "Gamified experiences", platforms: "facebook, instagram" },
  { name: "Alibaba.com", url: "m.alibaba.com", cat: "B2B SaaS", country: "Global", rev: 180224550, mrr: 8972550, ads: 87966, activeAds: 27362, inactiveAds: 60604, reach: 1629450555, adSpend: 0, tech: "Unknown", score: 0, duration: 0, desc: "B2B marketplace", angle: "Global wholesale", platforms: "facebook, instagram" },
  { name: "Shopify", url: "shopify.com", cat: "E-commerce SaaS", country: "UK", rev: 98961675, mrr: 0, ads: 812, activeAds: 773, inactiveAds: 39, reach: 735567951, adSpend: 0, tech: "Shopify", score: 0, duration: 0, desc: "E-commerce platform", angle: "All-in-one commerce", platforms: "facebook, instagram" },
  { name: "Disney+", url: "disneyplus.com", cat: "Content & Media", country: "UK", rev: 100000560, mrr: 0, ads: 1313, activeAds: 187, inactiveAds: 1126, reach: 665637386, adSpend: 0, tech: "Next.js", score: 0, duration: 0, desc: "Streaming service", angle: "Family entertainment", platforms: "facebook, instagram" },
  { name: "OpenAI", url: "chatgpt.com", cat: "B2C SaaS", country: "UK", rev: 53258910, mrr: 1448100, ads: 774, activeAds: 274, inactiveAds: 500, reach: 357193412, adSpend: 0, tech: "Express.js", score: 0, duration: 0, desc: "AI assistant platform", angle: "Conversational AI", platforms: "facebook, instagram" },
  { name: "Samsung", url: "samsung.com", cat: "B2B SaaS", country: "UK", rev: 52682010, mrr: 12582900, ads: 419, activeAds: 419, inactiveAds: 0, reach: 351213387, adSpend: 0, tech: "Unknown", score: 0, duration: 0, desc: "Electronics giant", angle: "Innovation leader", platforms: "facebook, instagram" },
  { name: "American Express", url: "americanexpress.com", cat: "B2C SaaS", country: "UK", rev: 68867850, mrr: 13099500, ads: 1170, activeAds: 418, inactiveAds: 752, reach: 459119027, adSpend: 0, tech: "Express.js", score: 0, duration: 0, desc: "Financial services", angle: "Premium rewards", platforms: "facebook, instagram" },
  { name: "Paramount+", url: "paramountplus.com", cat: "Content & Media", country: "UK", rev: 98967660, mrr: 0, ads: 1100, activeAds: 204, inactiveAds: 896, reach: 658908852, adSpend: 0, tech: "Next.js", score: 0, duration: 0, desc: "Streaming service", angle: "Exclusive content", platforms: "facebook, instagram" },
]

/* Real Sky Brand Detail from /api/brands/:id */
const SKY_DETAIL = {
  reachByGender: { male: 1016871406, female: 706431331, unknown: 20918737 },
  reachByAge: { "18-24": 247671513, "25-34": 471579718, "35-44": 378811851, "45-54": 267164983, "55-64": 223759007, "65+": 155228451 },
  topLandingPages: { "/broadband": 65, "/s/deals": 53, "/vip": 30, "/app/tab/vip": 27, "/s": 22 },
  featuredAd: { text: "Get 99% coverage so you're covered for when it matters most!", headline: "Expect more with Sky Mobile", reach: 15268266 },
}

/* Real Ads from /api/brands/:id/ads */
const REAL_ADS = [
  { brand: "Sky", url: "sky.com", copy: "Get 99% coverage so you're covered for when it matters most!", headline: "Expect more with Sky Mobile", format: "video", reach: 15268266, status: "inactive", days: 24, platform: "facebook" },
  { brand: "Sky", url: "sky.com", copy: "Feel Something Extraordinary with Sky TV, Netflix & discovery+", headline: "Sky Essential TV for \u00a315 a month.", format: "image", reach: 10907700, status: "inactive", days: 50, platform: "facebook" },
  { brand: "Alibaba.com", url: "m.alibaba.com", copy: "Source from verified suppliers worldwide", headline: "Alibaba.com - Global B2B Marketplace", format: "carousel", reach: 28000000, status: "active", days: 120, platform: "facebook" },
]

/* Real Editor Picks from /api/editor-picks */
const EDITOR_PICKS = {
  yesterday: { name: "TCL Mobile", logo: "https://graph.facebook.com/311936329738267/picture?type=large", cat: "Eletronicos Domesticos", mrr: 70176, ads: 847, headline: "TCL Mobile: 6,5 milhoes alcancados e R$ 842 mil em receita com Smart TVs", score: 78, topRevenue: "$14163 est" },
  today: { name: "Sammontana", logo: "https://graph.facebook.com/214530628575931/picture?type=large", cat: "Assinatura de Sorvetes", mrr: 130578, ads: 10, headline: "Sammontana: +14M alcancados e sabores sazonais que conquistam fas!", score: 85, topRevenue: "$325043 est" },
}

function fmt(n: number) {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}
function fmtReach(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return `${n}`
}
function fmtPlain(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}
function fav(url: string) { return `https://www.google.com/s2/favicons?domain=${url}&sz=64` }
function adHealth(active: number, total: number) { return total > 0 ? Math.round((active / total) * 100) : 0 }

const containerV = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const itemV = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }

/* ── 1. SEARCH UI (real brands table) ────────────────────── */
function SearchUI() {
  const brands = API_BRANDS.slice(0, 5)
  const [hl, setHl] = useState(0)
  const [txt, setTxt] = useState("")
  const terms = ["Shopify", "OpenAI", "Disney+", "Sky", "Samsung"]
  useEffect(() => { const t = setInterval(() => setHl(p => (p + 1) % brands.length), 2400); return () => clearInterval(t) }, [brands.length])
  useEffect(() => {
    let ti = 0, ci = 0, del = false
    const iv = setInterval(() => {
      const w = terms[ti]
      if (!del) { ci++; setTxt(w.slice(0, ci)); if (ci === w.length) del = true }
      else { ci--; setTxt(w.slice(0, ci)); if (ci === 0) { del = false; ti = (ti + 1) % terms.length } }
    }, 110)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[oklch(0.14_0.01_260)]">
        <Search className="w-3.5 h-3.5 text-[oklch(0.62_0.19_260)]" />
        <span className="text-xs text-[oklch(0.55_0_0)] flex-1">{txt}<span className="animate-pulse text-[oklch(0.62_0.19_260)]">|</span></span>
        <span className="text-[9px] px-2 py-0.5 bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] rounded-full text-[oklch(0.62_0.19_260)] font-mono font-medium">240K+</span>
      </div>
      <div className="grid grid-cols-[1fr_72px_72px_48px] px-4 py-1.5 text-[8px] text-[oklch(0.35_0_0)] uppercase tracking-widest border-b border-[oklch(0.10_0.008_260)]">
        <span>Marca</span><span className="text-right">Receita</span><span className="text-right">Reach</span><span className="text-right">Ads</span>
      </div>
      {brands.map((b, i) => {
        const health = adHealth(b.activeAds, b.ads)
        return (
          <div key={b.name}
            className="grid grid-cols-[1fr_72px_72px_48px] items-center px-4 py-2 border-b border-[oklch(0.09_0.008_260)] last:border-b-0 cursor-pointer hover:bg-[oklch(0.62_0.19_260/0.03)] transition-colors"
            style={{ backgroundColor: i === hl ? "rgba(99, 102, 241, 0.06)" : undefined }}>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fav(b.url) || "/placeholder.svg"} alt={b.name} className="w-5 h-5 rounded" />
              <div>
                <p className="text-[11px] font-semibold text-[oklch(0.92_0_0)] leading-tight">{b.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[7px] text-[oklch(0.40_0_0)]">{b.cat}</span>
                  <span className="text-[7px] text-[oklch(0.25_0_0)]">-</span>
                  <span className="text-[7px] text-[oklch(0.35_0_0)]">{b.country}</span>
                </div>
              </div>
            </div>
            <p className="text-[10px] font-mono text-[oklch(0.92_0_0)] text-right">{fmt(b.rev)}</p>
            <p className="text-[10px] font-mono text-[oklch(0.55_0_0)] text-right">{fmtReach(b.reach)}</p>
            <div className="text-right">
              <span className={`text-[9px] font-mono ${health > 50 ? "text-[oklch(0.70_0.18_150)]" : health > 20 ? "text-[oklch(0.65_0.12_85)]" : "text-[oklch(0.50_0_0)]"}`}>{b.activeAds}</span>
              <span className="text-[7px] text-[oklch(0.25_0_0)]">/{b.ads}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ── 2. ADS GALLERY (real ads from API) ──────────────────── */
function AdsGalleryUI() {
  const [idx, setIdx] = useState(0)
  useEffect(() => { const t = setInterval(() => setIdx(p => (p + 1) % REAL_ADS.length), 3500); return () => clearInterval(t) }, [])
  const ad = REAL_ADS[idx]
  const isActive = ad.status === "active"

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="relative h-28 bg-gradient-to-br from-[oklch(0.10_0.02_260)] to-[oklch(0.06_0.01_240)] flex flex-col items-center justify-center border-b border-[oklch(0.14_0.01_260)] px-3">
        <div className="w-10 h-10 rounded-xl bg-[oklch(0.62_0.19_260/0.08)] border border-[oklch(0.62_0.19_260/0.2)] flex items-center justify-center mb-2">
          {ad.format === "video" ? <Play className="w-4 h-4 text-[oklch(0.62_0.19_260)]" /> : <ImageIcon className="w-4 h-4 text-[oklch(0.62_0.19_260)]" />}
        </div>
        <p className="text-[8px] text-[oklch(0.50_0_0)] text-center leading-relaxed max-w-[90%] line-clamp-2">{ad.copy}</p>
        <div className="absolute top-2 right-2">
          <span className={`text-[7px] px-1.5 py-0.5 rounded-full font-medium ${isActive ? "bg-[oklch(0.70_0.18_150/0.15)] text-[oklch(0.70_0.18_150)]" : "bg-[oklch(0.45_0.08_60/0.15)] text-[oklch(0.55_0.08_60)]"}`}>
            {isActive ? "Ativo" : "Inativo"}
          </span>
        </div>
        <div className="absolute top-2 left-2 flex items-center gap-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fav(ad.url) || "/placeholder.svg"} alt={ad.brand} className="w-4 h-4 rounded" />
          <span className="text-[8px] font-medium text-[oklch(0.75_0_0)]">{ad.brand}</span>
        </div>
        <div className="absolute bottom-2 left-2 flex items-center gap-1">
          <Clock className="w-2.5 h-2.5 text-[oklch(0.30_0_0)]" />
          <span className="text-[7px] text-[oklch(0.35_0_0)] font-mono">{ad.days}d</span>
        </div>
        <div className="absolute bottom-2 right-2">
          <span className="text-[7px] px-1.5 py-0.5 rounded bg-[oklch(0.10_0.01_260)] text-[oklch(0.45_0_0)] border border-[oklch(0.14_0.01_260)] capitalize">{ad.format}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 divide-x divide-[oklch(0.10_0.008_260)]">
        {[
          { icon: Eye, label: "Alcance", val: fmtReach(ad.reach) },
          { icon: Globe, label: "Plataforma", val: ad.platform },
          { icon: Calendar, label: "Duracao", val: `${ad.days} dias` },
        ].map(m => (
          <div key={m.label} className="px-3 py-2.5 text-center">
            <m.icon className="w-3 h-3 text-[oklch(0.40_0_0)] mx-auto mb-1" />
            <p className="text-[10px] font-mono font-semibold text-[oklch(0.92_0_0)] capitalize">{m.val}</p>
            <p className="text-[7px] text-[oklch(0.35_0_0)] uppercase tracking-widest mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1.5 py-2 border-t border-[oklch(0.10_0.008_260)]">
        {REAL_ADS.map((_, i) => (
          <div key={i} className={`h-1.5 rounded-full transition-all ${i === idx ? "bg-[oklch(0.62_0.19_260)] w-4" : "bg-[oklch(0.20_0.01_260)] w-1.5"}`} />
        ))}
      </div>
    </div>
  )
}

/* ── 3. ATLAS AI ─────────────────────────────────────────── */
function AtlasAIUI() {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600)
    const t2 = setTimeout(() => setPhase(2), 2200)
    const t3 = setTimeout(() => setPhase(3), 4200)
    const t4 = setTimeout(() => setPhase(4), 6000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [])

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-gradient-to-br from-[oklch(0.08_0.02_260)] to-[oklch(0.06_0.008_260)] shadow-[0_0_40px_-12px_oklch(0.62_0.19_260/0.15)]">
      <div className="flex items-center gap-2.5 px-3 py-2.5 border-b border-[oklch(0.14_0.01_260)] bg-[oklch(0.05_0.008_260)]">
        <div className="relative w-6 h-6 rounded-lg bg-gradient-to-br from-[oklch(0.62_0.19_260)] to-[oklch(0.55_0.22_240)] flex items-center justify-center shadow-lg shadow-[oklch(0.62_0.19_260/0.3)]">
          <Brain className="w-3.5 h-3.5 text-[oklch(0.97_0_0)]" />
          <div className="absolute -inset-1 bg-[oklch(0.62_0.19_260)] rounded-lg blur-md opacity-30 animate-pulse" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[oklch(0.92_0_0)] tracking-tight">ATLAS</span>
            <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[oklch(0.62_0.19_260/0.15)] to-[oklch(0.75_0.15_220/0.15)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.3)] font-medium">{"IA Estrat\u00e9gica"}</span>
          </div>
          <p className="text-[7px] text-[oklch(0.45_0_0)] mt-0.5">{"An\u00e1lise competitiva em tempo real"}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="relative">
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.70_0.18_150)]" />
            <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[oklch(0.70_0.18_150)] animate-ping" />
          </div>
          <span className="text-[7px] text-[oklch(0.70_0.18_150)] font-medium">Online</span>
        </div>
      </div>
      <div className="p-3 space-y-2.5 min-h-[120px]">
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex justify-end"
          >
            <div className="max-w-[85%] px-3 py-2 rounded-xl rounded-br-sm bg-gradient-to-br from-[oklch(0.62_0.19_260/0.12)] to-[oklch(0.55_0.22_240/0.08)] border border-[oklch(0.62_0.19_260/0.2)] text-[9px] text-[oklch(0.92_0_0)] leading-relaxed font-medium shadow-sm">
              Analise a Sky como oportunidade
            </div>
          </motion.div>
        )}
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex justify-start"
          >
            <div className="max-w-[92%] px-3 py-2.5 rounded-xl rounded-bl-sm bg-[oklch(0.09_0.012_260)] border border-[oklch(0.16_0.015_260)] text-[9px] text-[oklch(0.75_0_0)] leading-relaxed shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fav("sky.com") || "/placeholder.svg"} alt="Sky" className="w-4 h-4 rounded" />
                <p className="font-bold text-[oklch(0.62_0.19_260)] text-[10px]">Sky</p>
                <span className="text-[7px] text-[oklch(0.40_0_0)]">{"•"}</span>
                <span className="text-[8px] font-mono text-[oklch(0.70_0.15_85)]">$261.6M</span>
              </div>
              <p className="text-[8px] leading-relaxed">{"3.956 ads rastreados "}<span className="text-[oklch(0.70_0.18_150)]">(313 ativos)</span>{". Reach de "}<span className="font-semibold text-[oklch(0.88_0_0)]">1.7B</span>{". P\u00fablico: 58% masculino, 42% feminino. Maior faixa: 25-34 anos (27%)."}</p>
            </div>
          </motion.div>
        )}
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex justify-start"
          >
            <div className="max-w-[92%] px-3 py-2.5 rounded-xl rounded-bl-sm bg-gradient-to-br from-[oklch(0.09_0.012_260)] to-[oklch(0.08_0.01_240)] border border-[oklch(0.62_0.19_260/0.2)] text-[9px] text-[oklch(0.75_0_0)] leading-relaxed shadow-md">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Zap className="w-3 h-3 text-[oklch(0.75_0.15_85)]" />
                <p className="font-bold text-[oklch(0.75_0.15_85)] text-[10px]">{"An\u00e1lise Estrat\u00e9gica"}</p>
              </div>
              <p className="text-[8.5px] leading-relaxed mb-2">{"Alta competi\u00e7\u00e3o, parcerias complexas necess\u00e1rias. "}<span className="px-1.5 py-0.5 rounded bg-[oklch(0.55_0.08_60/0.15)] text-[oklch(0.65_0.12_60)] font-mono font-bold text-[8px]">Score: 2/100</span></p>
              <div className="flex items-start gap-1.5 px-2 py-1.5 rounded-lg bg-[oklch(0.62_0.19_260/0.08)] border border-[oklch(0.62_0.19_260/0.15)]">
                <Target className="w-3 h-3 text-[oklch(0.62_0.19_260)] flex-shrink-0 mt-0.5" />
                <p className="text-[8px] text-[oklch(0.85_0_0)] leading-relaxed"><span className="font-semibold text-[oklch(0.62_0.19_260)]">{"Recomenda\u00e7\u00e3o:"}</span>{" Foque em nichos verticais como broadband bundles com ofertas exclusivas regionais."}</p>
              </div>
            </div>
          </motion.div>
        )}
        {phase < 3 && (
          <div className="flex gap-1.5 px-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" style={{ animationDelay: "0.2s" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 px-3 py-2.5 border-t border-[oklch(0.14_0.01_260)] bg-[oklch(0.05_0.008_260)] hover:bg-[oklch(0.06_0.01_260)] transition-colors cursor-pointer group">
        <MessageSquare className="w-3.5 h-3.5 text-[oklch(0.40_0_0)] group-hover:text-[oklch(0.62_0.19_260)] transition-colors" />
        <span className="text-[9px] text-[oklch(0.45_0_0)] group-hover:text-[oklch(0.75_0_0)] transition-colors flex-1">Pergunte ao ATLAS sobre qualquer SaaS...</span>
        <ArrowUpRight className="w-3.5 h-3.5 text-[oklch(0.62_0.19_260)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </div>
    </div>
  )
}

/* ── 4. COMPARE (Shopify vs OpenAI real data) ────────────── */
function CompareUI() {
  const a = API_BRANDS.find(b => b.name === "Shopify")!
  const b2 = API_BRANDS.find(b => b.name === "OpenAI")!

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="flex items-center justify-center gap-4 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        {[a, b2].map((br, i) => (
          <div key={br.name} className="flex items-center gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fav(br.url) || "/placeholder.svg"} alt={br.name} className="w-4 h-4 rounded" />
            <span className="text-[10px] font-semibold text-[oklch(0.88_0_0)]">{br.name}</span>
            {i === 0 && <span className="text-[8px] text-[oklch(0.30_0_0)] mx-1.5">vs</span>}
          </div>
        ))}
      </div>
      <div className="divide-y divide-[oklch(0.09_0.008_260)]">
        {[
          { label: "Receita Est.", vals: [fmt(a.rev), fmt(b2.rev)] },
          { label: "MRR", vals: [a.mrr ? fmt(a.mrr) : "N/A", b2.mrr ? fmt(b2.mrr) : "N/A"] },
          { label: "Ads Ativos", vals: [`${a.activeAds}/${a.ads}`, `${b2.activeAds}/${b2.ads}`] },
          { label: "Alcance Total", vals: [fmtReach(a.reach), fmtReach(b2.reach)] },
          { label: "Tecnologia", vals: [a.tech, b2.tech] },
          { label: "Plataformas", vals: [a.platforms, b2.platforms] },
        ].map(row => (
          <div key={row.label} className="grid grid-cols-[1fr_72px_72px] items-center px-3 py-1.5">
            <span className="text-[8px] text-[oklch(0.40_0_0)] uppercase tracking-wide">{row.label}</span>
            {row.vals.map((v, i) => (
              <span key={i} className="text-[9px] font-mono text-center text-[oklch(0.80_0_0)]">{v}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="px-3 py-2 border-t border-[oklch(0.14_0.01_260)] flex items-center justify-center gap-1.5 bg-[oklch(0.62_0.19_260/0.04)]">
        <Target className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        <span className="text-[9px] text-[oklch(0.62_0.19_260)] font-medium">Shopify: 95% ads ativos vs OpenAI: 35%</span>
      </div>
    </div>
  )
}

/* ── 5. TRENDS DASHBOARD (real data) ─────────────────────── */
function TrendsDashboardUI() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const categories = [
    { name: "B2C SaaS", count: "89.2K", pct: 88, color: "#6366f1" },
    { name: "Content & Media", count: "45.1K", pct: 72, color: "#38bdf8" },
    { name: "E-commerce", count: "38.7K", pct: 62, color: "#eab308" },
    { name: "B2B SaaS", count: "31.4K", pct: 50, color: "#22c55e" },
    { name: "FinTech", count: "22.8K", pct: 36, color: "#a855f7" },
  ]

  const topByAds = [...API_BRANDS].sort((x, y) => y.activeAds - x.activeAds).slice(0, 5)
  const topByRevenue = [...API_BRANDS].sort((x, y) => y.rev - x.rev).slice(0, 5)

  return (
    <div ref={ref} className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="grid grid-cols-4 divide-x divide-[oklch(0.10_0.008_260)] border-b border-[oklch(0.10_0.008_260)]">
        {[
          { label: "Marcas", val: "240K+" },
          { label: "Ads Rastreados", val: "1.2M" },
          { label: "Paises", val: "190+" },
          { label: "Receita Total", val: "$4.2B" },
        ].map(kpi => (
          <div key={kpi.label} className="px-2 py-2.5 text-center">
            <p className="text-sm font-mono font-bold text-[oklch(0.97_0_0)]">{kpi.val}</p>
            <p className="text-[7px] text-[oklch(0.35_0_0)] uppercase tracking-widest">{kpi.label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 divide-x divide-[oklch(0.10_0.008_260)]">
        <div className="p-3 space-y-2">
          <p className="text-[8px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-2">Por Categoria</p>
          {categories.map((c, i) => (
            <div key={c.name}>
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[9px] text-[oklch(0.65_0_0)]">{c.name}</span>
                <span className="text-[8px] font-mono text-[oklch(0.50_0_0)]">{c.count}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[oklch(0.10_0.008_260)] overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${c.pct}%` } : {}} transition={{ duration: 1, delay: i * 0.12, ease: "easeOut" }} className="h-full rounded-full" style={{ backgroundColor: c.color }} />
              </div>
            </div>
          ))}
        </div>
        <div className="p-3">
          <p className="text-[8px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-2">Ranking por Ads Ativos</p>
          <div className="space-y-1.5">
            {topByAds.map((br, i) => (
              <div key={br.name} className="flex items-center gap-1.5">
                <span className="text-[8px] font-mono text-[oklch(0.30_0_0)] w-3">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fav(br.url) || "/placeholder.svg"} alt={br.name} className="w-3.5 h-3.5 rounded" />
                <span className="text-[8px] text-[oklch(0.70_0_0)] flex-1 truncate">{br.name}</span>
                <span className="text-[8px] font-mono text-[oklch(0.62_0.19_260)]">{fmtPlain(br.activeAds)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-2 border-t border-[oklch(0.10_0.008_260)]">
            <p className="text-[8px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-2">Top Receita</p>
            {topByRevenue.slice(0, 3).map((br) => (
              <div key={br.name} className="flex items-center gap-1.5 mb-1">
                <Flame className="w-2.5 h-2.5 text-[oklch(0.65_0.15_40)]" />
                <span className="text-[8px] text-[oklch(0.70_0_0)] flex-1 truncate">{br.name}</span>
                <span className="text-[8px] font-mono text-[oklch(0.75_0.15_85)]">{fmt(br.rev)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── 6. EDITOR'S PICKS (real from /api/editor-picks) ─────── */
function EditorPicksUI() {
  const [tab, setTab] = useState<"yesterday" | "today">("today")
  const pick = EDITOR_PICKS[tab]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <Star className="w-3 h-3 text-[oklch(0.75_0.15_85)]" />
        <span className="text-[10px] font-semibold text-[oklch(0.80_0_0)]">Picks</span>
        <div className="ml-auto flex gap-1">
          {(["yesterday", "today"] as const).map(d => (
            <button type="button" key={d} onClick={() => setTab(d)} className={`text-[7px] px-1.5 py-0.5 rounded-full transition-colors ${d === tab ? "bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.2)]" : "bg-[oklch(0.10_0.008_260)] text-[oklch(0.35_0_0)] border border-transparent"}`}>
              {d === "yesterday" ? "Ontem" : "Hoje"}
            </button>
          ))}
        </div>
      </div>
      <div className="px-3 py-3">
        <div className="flex items-start gap-2.5 mb-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pick.logo || "/placeholder.svg"} alt={pick.name} className="w-8 h-8 rounded-lg bg-[oklch(0.10_0.01_260)]" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-[11px] font-semibold text-[oklch(0.92_0_0)]">{pick.name}</p>
              <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-[oklch(0.70_0.18_150/0.12)] text-[oklch(0.70_0.18_150)] border border-[oklch(0.70_0.18_150/0.15)]">Pick do Editor</span>
            </div>
            <span className="text-[8px] text-[oklch(0.45_0_0)]">{pick.cat}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-[oklch(0.62_0.19_260)]">{pick.score}</span>
            <p className="text-[6px] text-[oklch(0.35_0_0)]">SCORE</p>
          </div>
        </div>
        <p className="text-[9px] text-[oklch(0.60_0_0)] leading-relaxed mb-2">{pick.headline}</p>
        <div className="flex items-center gap-3 text-[8px]">
          <span className="font-mono text-[oklch(0.70_0.15_85)]">MRR: {fmt(pick.mrr)}</span>
          <span className="text-[oklch(0.25_0_0)]">-</span>
          <span className="font-mono text-[oklch(0.55_0_0)]">{pick.ads} ads</span>
          <span className="text-[oklch(0.25_0_0)]">-</span>
          <span className="font-mono text-[oklch(0.62_0.19_260)]">Top: {pick.topRevenue}</span>
        </div>
      </div>
    </div>
  )
}

/* ── 7. DETAILED ANALYSIS (real Sky data) ────────────────── */
function AnalysisUI() {
  const sky = API_BRANDS[0]
  const detail = SKY_DETAIL
  const totalReach = sky.reach
  const maleP = Math.round((detail.reachByGender.male / totalReach) * 100)
  const femaleP = Math.round((detail.reachByGender.female / totalReach) * 100)

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)] bg-[oklch(0.08_0.01_260)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fav(sky.url) || "/placeholder.svg"} alt={sky.name} className="w-5 h-5 rounded" />
        <div className="flex-1"><span className="text-[10px] font-semibold text-[oklch(0.88_0_0)]">{sky.name}</span><span className="text-[8px] text-[oklch(0.40_0_0)] ml-1.5">{sky.cat} - {sky.country}</span></div>
        <span className="text-[10px] font-mono font-bold text-[oklch(0.92_0_0)]">{fmt(sky.rev)}</span>
      </div>
      <div className="px-3 py-2 border-b border-[oklch(0.10_0.008_260)]">
        <p className="text-[7px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-1.5">Genero do Publico</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 rounded-full bg-[oklch(0.10_0.008_260)] overflow-hidden flex">
            <div className="h-full bg-[oklch(0.62_0.19_260)]" style={{ width: `${maleP}%` }} />
            <div className="h-full bg-[oklch(0.65_0.15_340)]" style={{ width: `${femaleP}%` }} />
          </div>
          <div className="flex gap-2 text-[7px]">
            <span className="text-[oklch(0.62_0.19_260)]">{maleP}% M</span>
            <span className="text-[oklch(0.65_0.15_340)]">{femaleP}% F</span>
          </div>
        </div>
      </div>
      <div className="px-3 py-2 border-b border-[oklch(0.10_0.008_260)]">
        <p className="text-[7px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-1.5">Idade</p>
        <div className="flex items-end gap-1 h-10">
          {Object.entries(detail.reachByAge).map(([age, val]) => {
            const pct = Math.round((val / totalReach) * 100)
            return (
              <div key={age} className="flex-1 flex flex-col items-center gap-0.5">
                <div className="w-full rounded-t bg-[oklch(0.62_0.19_260/0.6)]" style={{ height: `${Math.max(pct * 2, 4)}px` }} />
                <span className="text-[6px] text-[oklch(0.40_0_0)]">{age}</span>
              </div>
            )
          })}
        </div>
      </div>
      <div className="px-3 py-2">
        <p className="text-[7px] text-[oklch(0.40_0_0)] uppercase tracking-widest mb-1.5">Top Landing Pages</p>
        {Object.entries(detail.topLandingPages).slice(0, 3).map(([path, count]) => (
          <div key={path} className="flex items-center gap-1.5 mb-1">
            <Globe className="w-2.5 h-2.5 text-[oklch(0.30_0_0)]" />
            <span className="text-[8px] text-[oklch(0.55_0_0)] flex-1 font-mono">sky.com{path}</span>
            <span className="text-[8px] font-mono text-[oklch(0.62_0.19_260)]">{count} ads</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 8. ALERTS (real brand activity) ─────────────────────── */
function AlertsUI() {
  const alerts = [
    { brand: "Alibaba.com", url: "m.alibaba.com", event: "27.362 ads ativos monitorados", time: "agora", type: "hot" },
    { brand: "Shopify", url: "shopify.com", event: "773 de 812 ads ativos (95%)", time: "2m", type: "new" },
    { brand: "Samsung", url: "samsung.com", event: "100% dos ads ativos (419/419)", time: "15m", type: "score" },
    { brand: "Sky", url: "sky.com", event: "Reach: 1.7B pessoas - Ad spend: $174M", time: "1h", type: "update" },
    { brand: "OpenAI", url: "chatgpt.com", event: "MRR: $1.4M - 274 ads ativos", time: "3h", type: "new" },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.06_0.008_260)]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <Bell className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        <span className="text-[10px] font-semibold text-[oklch(0.80_0_0)]">Feed de Alertas</span>
        <span className="ml-auto text-[8px] px-1.5 py-0.5 rounded-full bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)] font-mono font-medium border border-[oklch(0.62_0.19_260/0.2)]">{alerts.length}</span>
      </div>
      <div className="divide-y divide-[oklch(0.09_0.008_260)]">
        {alerts.map(a => (
          <div key={a.event} className="flex items-center gap-2 px-3 py-2 hover:bg-[oklch(0.62_0.19_260/0.02)] transition-colors cursor-pointer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fav(a.url) || "/placeholder.svg"} alt={a.brand} className="w-4 h-4 rounded" />
            <div className="flex-1 min-w-0">
              <p className="text-[9px] text-[oklch(0.80_0_0)] truncate"><span className="font-semibold">{a.brand}</span><span className="text-[oklch(0.50_0_0)]"> - {a.event}</span></p>
            </div>
            <span className="text-[7px] text-[oklch(0.30_0_0)] font-mono shrink-0">{a.time}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Feature Config ──────────────────────────────────────── */
const features = [
  { icon: Search, title: "Pesquisa de Marcas", desc: "Busque entre 240K+ marcas SaaS por nome, categoria ou pais. Receita, MRR, reach e ads em tempo real.", span: "md:col-span-2", Visual: SearchUI },
  { icon: ImageIcon, title: "Galeria de Criativos", desc: "Visualize anuncios do Facebook/Meta com copy real, headlines, formato e metricas de alcance.", span: "", Visual: AdsGalleryUI },
  { icon: Brain, title: "ATLAS - IA Estrategica", desc: "Assistente com onboarding, 4 modos de operacao e insights em portugues com dados reais de cada marca.", span: "", Visual: AtlasAIUI },
  { icon: GitCompareArrows, title: "Comparacao de Marcas", desc: "Compare ate 4 marcas lado a lado com receita, MRR, ads ativos, alcance e tecnologia.", span: "", Visual: CompareUI },
  { icon: TrendingUp, title: "Painel de Tendencias", desc: "KPIs agregados, graficos por categorias, ranking por ads ativos e por receita.", span: "md:col-span-2", Visual: TrendsDashboardUI },
  { icon: Star, title: "Escolhas do Editor", desc: "Curadoria diaria automatizada com analise IA - headline, MRR, ads e top revenue por marca.", span: "", Visual: EditorPicksUI },
  { icon: BarChart3, title: "Analise Detalhada", desc: "Demographics (genero/idade), top landing pages, ad spend estimado e timeline de campanhas.", span: "", Visual: AnalysisUI },
  { icon: Bell, title: "Sistema de Alertas", desc: "Feed de atividades em tempo real com alertas sobre ads ativos, MRR e mudancas de performance.", span: "", Visual: AlertsUI },
]

export function BentoGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] mb-6">
            <Activity className="w-3.5 h-3.5 text-[oklch(0.62_0.19_260)]" />
            <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">Funcionalidades</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-4 text-balance" style={{ fontFamily: "var(--font-sans)" }}>
            {"Tudo que voce precisa para"}<br /><span className="gradient-text">dominar o mercado SaaS</span>
          </h2>
          <p className="text-[oklch(0.55_0_0)] max-w-2xl mx-auto text-lg leading-relaxed">
            {"Da descoberta a execucao. Ferramentas de inteligencia competitiva que transformam dados em oportunidades reais."}
          </p>
        </motion.div>

        <motion.div ref={ref} variants={containerV} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map(feature => {
            const Icon = feature.icon
            const Visual = feature.Visual
            return (
              <motion.div key={feature.title} variants={itemV} className={`group relative p-5 rounded-2xl bg-[oklch(0.09_0.012_260)] border border-[oklch(0.16_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.3)] transition-all duration-300 overflow-hidden ${feature.span}`}>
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
