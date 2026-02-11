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
} from "lucide-react"

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

/* ── VISUAL: Live Brand Search ─────────────────────────── */
function SearchUI() {
  const brands = [
    { name: "Calendly", cat: "Scheduling", mrr: "$23.4M", growth: "+12%", score: 78 },
    { name: "Notion", cat: "Productivity", mrr: "$18.7M", growth: "+8%", score: 71 },
    { name: "Loom", cat: "Video SaaS", mrr: "$9.2M", growth: "+22%", score: 85 },
    { name: "Instantly", cat: "CRM Sales", mrr: "$214K", growth: "+67%", score: 94 },
  ]
  const [highlighted, setHighlighted] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setHighlighted((p) => (p + 1) % brands.length), 2200)
    return () => clearInterval(t)
  }, [brands.length])

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      {/* Search bar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <Search className="w-3.5 h-3.5 text-[oklch(0.35_0_0)]" />
        <span className="text-xs text-[oklch(0.40_0_0)]">Buscar marcas SaaS...</span>
        <span className="ml-auto text-[8px] px-1.5 py-0.5 bg-[oklch(0.14_0.01_260)] rounded text-[oklch(0.40_0_0)] font-mono">240K+</span>
      </div>
      {/* Table header */}
      <div className="grid grid-cols-[1fr_70px_55px_40px] px-3 py-1.5 text-[9px] text-[oklch(0.35_0_0)] uppercase tracking-wider border-b border-[oklch(0.12_0.01_260)]">
        <span>Marca</span>
        <span className="text-right">MRR</span>
        <span className="text-right">Growth</span>
        <span className="text-right">Score</span>
      </div>
      {/* Rows */}
      {brands.map((b, i) => (
        <motion.div
          key={b.name}
          animate={{
            backgroundColor: i === highlighted ? "oklch(0.62 0.19 260 / 0.06)" : "transparent",
          }}
          className="grid grid-cols-[1fr_70px_55px_40px] items-center px-3 py-2 border-b border-[oklch(0.10_0.01_260)] last:border-b-0"
        >
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[oklch(0.62_0.19_260/0.15)] flex items-center justify-center text-[8px] font-bold text-[oklch(0.62_0.19_260)]">{b.name[0]}</div>
            <div>
              <p className="text-[10px] font-medium text-[oklch(0.90_0_0)] leading-tight">{b.name}</p>
              <p className="text-[8px] text-[oklch(0.35_0_0)]">{b.cat}</p>
            </div>
          </div>
          <p className="text-[10px] font-mono text-[oklch(0.90_0_0)] text-right">{b.mrr}</p>
          <p className="text-[10px] font-mono text-[oklch(0.70_0.18_150)] text-right">{b.growth}</p>
          <div className="flex justify-end">
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${b.score >= 90 ? "bg-[oklch(0.70_0.18_150/0.15)] text-[oklch(0.70_0.18_150)]" : b.score >= 80 ? "bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)]" : "bg-[oklch(0.70_0.15_85/0.15)] text-[oklch(0.70_0.15_85)]"}`}>
              {b.score}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

/* ── VISUAL: Ad Gallery ────────────────────────────────── */
function AdsGalleryUI() {
  const [activeAd, setActiveAd] = useState(0)
  const ads = [
    { format: "Video", platform: "Meta", impressions: "2.4M", ctr: "3.2%", spend: "$12.4K", status: "active" },
    { format: "Carousel", platform: "Meta", impressions: "1.8M", ctr: "4.1%", spend: "$8.7K", status: "active" },
    { format: "Static", platform: "Meta", impressions: "890K", ctr: "2.7%", spend: "$3.2K", status: "paused" },
  ]

  useEffect(() => {
    const t = setInterval(() => setActiveAd((p) => (p + 1) % ads.length), 3000)
    return () => clearInterval(t)
  }, [ads.length])

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      {/* Ad preview area */}
      <div className="relative h-24 bg-gradient-to-br from-[oklch(0.12_0.02_260)] to-[oklch(0.08_0.01_260)] flex items-center justify-center border-b border-[oklch(0.14_0.01_260)]">
        <div className="w-14 h-14 rounded-xl bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] flex items-center justify-center">
          <Play className="w-5 h-5 text-[oklch(0.62_0.19_260)]" />
        </div>
        <div className="absolute top-2 right-2 flex items-center gap-1">
          <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-[oklch(0.70_0.18_150/0.15)] text-[oklch(0.70_0.18_150)]">
            {ads[activeAd].status === "active" ? "Ativo" : "Pausado"}
          </span>
        </div>
        <div className="absolute bottom-2 left-2 text-[9px] text-[oklch(0.40_0_0)]">{ads[activeAd].format} Ad</div>
      </div>
      {/* Metrics */}
      <div className="grid grid-cols-3 gap-0 divide-x divide-[oklch(0.12_0.01_260)]">
        {[
          { icon: Eye, label: "Impressoes", val: ads[activeAd].impressions },
          { icon: MousePointerClick, label: "CTR", val: ads[activeAd].ctr },
          { icon: BarChart3, label: "Gasto", val: ads[activeAd].spend },
        ].map((m) => (
          <div key={m.label} className="px-2.5 py-2 text-center">
            <m.icon className="w-3 h-3 text-[oklch(0.35_0_0)] mx-auto mb-0.5" />
            <p className="text-[10px] font-mono text-[oklch(0.90_0_0)]">{m.val}</p>
            <p className="text-[7px] text-[oklch(0.35_0_0)] uppercase tracking-wide">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── VISUAL: ATLAS AI Chat ─────────────────────────────── */
function AtlasAIUI() {
  const messages = [
    { role: "user", text: "Analise a oportunidade do nicho de AI Resume" },
    { role: "atlas", text: "Score: 88/100. MRR medio $420K. 12 competidores ativos. Recomendo focar em diferenciais de integracao com LinkedIn." },
  ]
  const [showMessages, setShowMessages] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setShowMessages(1), 800)
    const t2 = setTimeout(() => setShowMessages(2), 2200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <div className="w-5 h-5 rounded-full bg-[oklch(0.62_0.19_260/0.2)] flex items-center justify-center">
          <Brain className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        </div>
        <span className="text-[10px] font-medium text-[oklch(0.75_0_0)]">ATLAS</span>
        <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-[oklch(0.62_0.19_260/0.1)] text-[oklch(0.62_0.19_260)]">Modo Estrategico</span>
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[oklch(0.70_0.18_150)] pulse-glow" />
      </div>
      {/* Messages */}
      <div className="p-3 space-y-2 min-h-[80px]">
        {messages.slice(0, showMessages).map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[85%] px-2.5 py-1.5 rounded-lg text-[9px] leading-relaxed ${
              m.role === "user"
                ? "bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.85_0_0)]"
                : "bg-[oklch(0.12_0.01_260)] text-[oklch(0.70_0_0)] border border-[oklch(0.16_0.015_260)]"
            }`}>
              {m.text}
            </div>
          </motion.div>
        ))}
        {showMessages < 2 && (
          <div className="flex gap-1 px-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" style={{ animationDelay: "0.15s" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] animate-pulse" style={{ animationDelay: "0.3s" }} />
          </div>
        )}
      </div>
      {/* Input */}
      <div className="flex items-center gap-2 px-3 py-2 border-t border-[oklch(0.14_0.01_260)]">
        <MessageSquare className="w-3 h-3 text-[oklch(0.30_0_0)]" />
        <span className="text-[9px] text-[oklch(0.30_0_0)]">Pergunte ao ATLAS...</span>
      </div>
    </div>
  )
}

/* ── VISUAL: Compare Brands ────────────────────────────── */
function CompareUI() {
  const brands = [
    { name: "Calendly", mrr: "$23.4M", ads: 47, score: 78, growth: "+12%" },
    { name: "Loom", mrr: "$9.2M", ads: 23, score: 85, growth: "+22%" },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      <div className="grid grid-cols-2 divide-x divide-[oklch(0.12_0.01_260)]">
        {brands.map((b) => (
          <div key={b.name} className="p-3 text-center">
            <div className="w-8 h-8 rounded-lg bg-[oklch(0.62_0.19_260/0.12)] flex items-center justify-center mx-auto mb-2">
              <span className="text-[10px] font-bold text-[oklch(0.62_0.19_260)]">{b.name[0]}</span>
            </div>
            <p className="text-[10px] font-medium text-[oklch(0.90_0_0)]">{b.name}</p>
            <p className="text-sm font-mono font-bold text-[oklch(0.97_0_0)] mt-1">{b.mrr}</p>
            <div className="mt-2 space-y-1">
              {[
                { label: "Ads Ativos", val: b.ads },
                { label: "Score", val: b.score },
                { label: "Growth", val: b.growth },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between text-[8px]">
                  <span className="text-[oklch(0.35_0_0)]">{row.label}</span>
                  <span className="text-[oklch(0.70_0_0)] font-mono">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="px-3 py-2 border-t border-[oklch(0.12_0.01_260)] flex items-center justify-center gap-1">
        <GitCompareArrows className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        <span className="text-[9px] text-[oklch(0.62_0.19_260)] font-medium">Comparacao detalhada</span>
      </div>
    </div>
  )
}

/* ── VISUAL: Trend Dashboard ───────────────────────────── */
function TrendsDashboardUI() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const categories = [
    { name: "AI Video", count: 342, pct: 85 },
    { name: "CRM Sales", count: 289, pct: 72 },
    { name: "EdTech", count: 234, pct: 58 },
    { name: "HealthTech", count: 198, pct: 49 },
  ]

  return (
    <div ref={ref} className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      {/* KPIs */}
      <div className="grid grid-cols-3 gap-0 divide-x divide-[oklch(0.12_0.01_260)] border-b border-[oklch(0.12_0.01_260)]">
        {[
          { label: "Total Marcas", val: "240K+" },
          { label: "MRR Medio", val: "$847K" },
          { label: "Ads Ativos", val: "1.2M" },
        ].map((kpi) => (
          <div key={kpi.label} className="px-3 py-2 text-center">
            <p className="text-xs font-mono font-bold text-[oklch(0.97_0_0)]">{kpi.val}</p>
            <p className="text-[7px] text-[oklch(0.35_0_0)] uppercase tracking-wide">{kpi.label}</p>
          </div>
        ))}
      </div>
      {/* Category bars */}
      <div className="p-3 space-y-2">
        {categories.map((c, i) => (
          <div key={c.name}>
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-[9px] text-[oklch(0.65_0_0)]">{c.name}</span>
              <span className="text-[8px] font-mono text-[oklch(0.50_0_0)]">{c.count}</span>
            </div>
            <div className="h-1.5 rounded-full bg-[oklch(0.12_0.01_260)] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: `${c.pct}%` } : {}}
                transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ backgroundColor: i === 0 ? "oklch(0.62 0.19 260)" : i === 1 ? "oklch(0.65 0.15 200)" : i === 2 ? "oklch(0.70 0.15 85)" : "oklch(0.60 0.15 140)" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── VISUAL: Editor's Picks ────────────────────────────── */
function EditorPicksUI() {
  const picks = [
    { name: "AutoShorts.ai", cat: "AI Video", mrr: "$840K", verdict: "Oportunidade Forte" },
    { name: "Instantly.ai", cat: "CRM Sales", mrr: "$214K", verdict: "Alto Potencial" },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <Star className="w-3 h-3 text-[oklch(0.75_0.15_85)]" />
        <span className="text-[10px] font-medium text-[oklch(0.75_0_0)]">Picks de Hoje</span>
        <div className="ml-auto flex gap-1">
          {["Ontem", "Hoje", "Amanha"].map((d, i) => (
            <span key={d} className={`text-[7px] px-1.5 py-0.5 rounded-full ${i === 1 ? "bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)]" : "bg-[oklch(0.12_0.01_260)] text-[oklch(0.35_0_0)]"}`}>{d}</span>
          ))}
        </div>
      </div>
      <div className="divide-y divide-[oklch(0.12_0.01_260)]">
        {picks.map((p) => (
          <div key={p.name} className="flex items-center gap-2.5 px-3 py-2.5">
            <div className="w-7 h-7 rounded bg-[oklch(0.62_0.19_260/0.12)] flex items-center justify-center shrink-0">
              <Zap className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-[10px] font-medium text-[oklch(0.90_0_0)]">{p.name}</p>
                <span className="text-[7px] px-1 py-0.5 rounded bg-[oklch(0.70_0.18_150/0.12)] text-[oklch(0.70_0.18_150)]">{p.verdict}</span>
              </div>
              <p className="text-[8px] text-[oklch(0.40_0_0)]">{p.cat} - {p.mrr}/mo</p>
            </div>
            <ArrowUpRight className="w-3 h-3 text-[oklch(0.30_0_0)]" />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── VISUAL: Detailed Analysis ─────────────────────────── */
function AnalysisUI() {
  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      {/* Brand header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <div className="w-6 h-6 rounded bg-[oklch(0.62_0.19_260/0.15)] flex items-center justify-center">
          <span className="text-[8px] font-bold text-[oklch(0.62_0.19_260)]">C</span>
        </div>
        <span className="text-[10px] font-medium text-[oklch(0.85_0_0)]">Calendly</span>
        <span className="text-[8px] text-[oklch(0.40_0_0)]">Scheduling</span>
      </div>
      {/* Data channels */}
      <div className="p-3 space-y-2">
        {[
          { icon: Globe, label: "Google Ads", val: "47 ativos", status: true },
          { icon: Youtube, label: "YouTube Ads", val: "12 criativos", status: true },
          { icon: Smartphone, label: "App Store", val: "Rank #8", status: true },
          { icon: Play, label: "Google Play", val: "Rank #15", status: true },
        ].map((ch) => (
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

/* ── VISUAL: Alerts ────────────────────────────────────── */
function AlertsUI() {
  const alerts = [
    { brand: "Calendly", event: "Novo criativo detectado", time: "2m atras" },
    { brand: "Loom", event: "MRR atualizado: +$120K", time: "15m atras" },
    { brand: "Notion", event: "Campanha pausada", time: "1h atras" },
  ]

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-[oklch(0.16_0.015_260)] bg-[oklch(0.08_0.01_260)]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[oklch(0.14_0.01_260)]">
        <Bell className="w-3 h-3 text-[oklch(0.62_0.19_260)]" />
        <span className="text-[10px] font-medium text-[oklch(0.75_0_0)]">Alertas Recentes</span>
        <span className="ml-auto text-[8px] px-1.5 py-0.5 rounded-full bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)] font-medium">3</span>
      </div>
      <div className="divide-y divide-[oklch(0.10_0.01_260)]">
        {alerts.map((a) => (
          <div key={a.event} className="flex items-start gap-2 px-3 py-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] mt-1 shrink-0 pulse-glow" />
            <div className="flex-1 min-w-0">
              <p className="text-[9px] text-[oklch(0.80_0_0)]"><span className="font-medium">{a.brand}</span> - {a.event}</p>
              <p className="text-[7px] text-[oklch(0.35_0_0)]">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Features Config ───────────────────────────────────── */
const features = [
  {
    icon: Search,
    title: "Pesquisa de Marcas",
    desc: "Busque entre 240K+ marcas SaaS por nome, categoria ou pais. Dados completos de receita, MRR e gastos com ads.",
    span: "md:col-span-2",
    Visual: SearchUI,
  },
  {
    icon: ImageIcon,
    title: "Galeria de Criativos",
    desc: "Visualize anuncios ativos do Facebook/Meta com metricas de performance, filtros por formato e status.",
    span: "",
    Visual: AdsGalleryUI,
  },
  {
    icon: Brain,
    title: "ATLAS - IA Estrategica",
    desc: "Assistente com onboarding personalizado, 4 modos de operacao e insights em portugues baseados no seu perfil.",
    span: "",
    Visual: AtlasAIUI,
  },
  {
    icon: GitCompareArrows,
    title: "Comparacao de Marcas",
    desc: "Compare ate 4 marcas lado a lado com metricas de desempenho e AI Opportunity Score.",
    span: "",
    Visual: CompareUI,
  },
  {
    icon: TrendingUp,
    title: "Painel de Tendencias",
    desc: "KPIs agregados do mercado, graficos por categorias e ranking das marcas mais ativas.",
    span: "md:col-span-2",
    Visual: TrendsDashboardUI,
  },
  {
    icon: Star,
    title: "Escolhas do Editor",
    desc: "Curadoria diaria automatizada de micro-SaaS B2C com analise gerada por IA, pontos fortes e estrategias.",
    span: "",
    Visual: EditorPicksUI,
  },
  {
    icon: BarChart3,
    title: "Analise Detalhada",
    desc: "Headlines, CTAs, timeline de campanhas e dados do Google Ads, YouTube, App Store e Google Play.",
    span: "",
    Visual: AnalysisUI,
  },
  {
    icon: Bell,
    title: "Sistema de Alertas",
    desc: "Monitoramento de marcas favoritas com feed de atividades e insights de mercado em tempo real.",
    span: "",
    Visual: AlertsUI,
  },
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
            <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">
              Funcionalidades
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-4"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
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
                className={`group relative p-5 rounded-2xl bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.3)] transition-all duration-300 overflow-hidden ${feature.span}`}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-[oklch(0.62_0.19_260/0.02)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-[oklch(0.62_0.19_260/0.1)]">
                      <Icon className="w-4 h-4 text-[oklch(0.62_0.19_260)]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[oklch(0.97_0_0)] leading-tight">
                        {feature.title}
                      </h3>
                    </div>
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
