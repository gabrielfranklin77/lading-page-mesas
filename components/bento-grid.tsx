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

function AnimatedOpportunityScore() {
  const [score, setScore] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let current = 0
    const timer = setInterval(() => {
      current += 1
      if (current >= 87) {
        setScore(87)
        clearInterval(timer)
      } else {
        setScore(current)
      }
    }, 20)
    return () => clearInterval(timer)
  }, [isInView])

  return (
    <div ref={ref} className="flex items-center gap-3 mt-4">
      <div className="relative w-16 h-16">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="oklch(0.15 0.01 260)" strokeWidth="3" />
          <circle
            cx="18"
            cy="18"
            r="15.5"
            fill="none"
            stroke="oklch(0.62 0.19 260)"
            strokeWidth="3"
            strokeDasharray={`${(score / 100) * 97.4} 97.4`}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[oklch(0.97_0_0)]">
          {score}
        </span>
      </div>
      <div>
        <p className="text-sm font-medium text-[oklch(0.97_0_0)]">AI Score</p>
        <p className="text-xs text-[oklch(0.45_0_0)]">Oportunidade forte</p>
      </div>
    </div>
  )
}

function LiveBrandSearch() {
  const brands = [
    { name: "Calendly", mrr: "$23.4M", growth: "+12%" },
    { name: "Notion", mrr: "$18.7M", growth: "+8%" },
    { name: "Loom", mrr: "$9.2M", growth: "+22%" },
  ]
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible((prev) => (prev + 1) % brands.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [brands.length])

  return (
    <div className="mt-4 space-y-2">
      {brands.map((brand, i) => (
        <motion.div
          key={brand.name}
          initial={false}
          animate={{
            opacity: i <= visible ? 1 : 0.3,
            scale: i <= visible ? 1 : 0.98,
          }}
          className="flex items-center justify-between px-3 py-2 rounded-lg bg-[oklch(0.12_0.01_260)] border border-[oklch(0.18_0.015_260)]"
        >
          <span className="text-sm text-[oklch(0.75_0_0)]">{brand.name}</span>
          <div className="flex items-center gap-3">
            <span className="text-sm font-mono text-[oklch(0.97_0_0)]">{brand.mrr}</span>
            <span className="text-xs text-[oklch(0.70_0.15_160)] font-medium">
              {brand.growth}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function AdCreativePreview() {
  const [activeAd, setActiveAd] = useState(0)
  const ads = [
    { format: "Video", impressions: "2.4M", ctr: "3.2%" },
    { format: "Carousel", impressions: "1.8M", ctr: "4.1%" },
    { format: "Static", impressions: "890K", ctr: "2.7%" },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAd((prev) => (prev + 1) % ads.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [ads.length])

  return (
    <div className="mt-4 space-y-2">
      {ads.map((ad, i) => (
        <div
          key={ad.format}
          className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-300 ${
            i === activeAd
              ? "bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.3)]"
              : "bg-[oklch(0.12_0.01_260)] border border-transparent"
          }`}
        >
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                i === activeAd ? "bg-[oklch(0.62_0.19_260)]" : "bg-[oklch(0.30_0_0)]"
              }`}
            />
            <span className="text-sm text-[oklch(0.75_0_0)]">{ad.format}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[oklch(0.45_0_0)]">{ad.impressions}</span>
            <span className="text-xs font-mono text-[oklch(0.62_0.19_260)]">{ad.ctr}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function TrendChart() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const points = [
    { x: 0, y: 55 },
    { x: 15, y: 48 },
    { x: 30, y: 52 },
    { x: 45, y: 38 },
    { x: 60, y: 42 },
    { x: 75, y: 28 },
    { x: 90, y: 15 },
    { x: 100, y: 12 },
  ]
  const pathD = points.reduce(
    (acc, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`),
    ""
  )

  return (
    <svg ref={ref} viewBox="0 0 100 65" className="w-full h-20 mt-4">
      <defs>
        <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.62 0.19 260)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="oklch(0.62 0.19 260)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {isInView && (
        <>
          <path d={`${pathD} L 100 65 L 0 65 Z`} fill="url(#blueGrad)" className="opacity-60" />
          <path
            d={pathD}
            fill="none"
            stroke="oklch(0.62 0.19 260)"
            strokeWidth="2"
            strokeLinecap="round"
            className="draw-line"
          />
        </>
      )}
    </svg>
  )
}

const features = [
  {
    icon: Search,
    title: "Pesquisa de Marcas",
    desc: "Busque entre 240K+ marcas SaaS por nome, categoria ou pais. Dados completos de receita, MRR e gastos com ads.",
    span: "md:col-span-2",
    visual: "search",
  },
  {
    icon: ImageIcon,
    title: "Galeria de Criativos",
    desc: "Visualize anuncios ativos do Facebook/Meta com metricas de performance, filtros por formato e status.",
    span: "",
    visual: "ads",
  },
  {
    icon: Brain,
    title: "ATLAS - IA Estrategica",
    desc: "Assistente com onboarding personalizado, 4 modos de operacao e insights em portugues baseados no seu perfil.",
    span: "",
    visual: "score",
  },
  {
    icon: GitCompareArrows,
    title: "Comparacao de Marcas",
    desc: "Compare ate 4 marcas lado a lado com metricas de desempenho e AI Opportunity Score.",
    span: "",
    visual: "compare",
  },
  {
    icon: TrendingUp,
    title: "Painel de Tendencias",
    desc: "KPIs agregados do mercado, graficos por categorias e ranking das marcas mais ativas.",
    span: "md:col-span-2",
    visual: "trends",
  },
  {
    icon: Star,
    title: "Escolhas do Editor",
    desc: "Curadoria diaria automatizada de micro-SaaS B2C com analise gerada por IA, pontos fortes e estrategias.",
    span: "",
    visual: "picks",
  },
  {
    icon: BarChart3,
    title: "Analise Detalhada",
    desc: "Headlines, CTAs, timeline de campanhas e dados do Google Ads, YouTube, App Store e Google Play.",
    span: "",
    visual: "analysis",
  },
  {
    icon: Bell,
    title: "Sistema de Alertas",
    desc: "Monitoramento de marcas favoritas com feed de atividades e insights de mercado em tempo real.",
    span: "",
    visual: "alerts",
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
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={`group relative p-6 rounded-2xl bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.3)] hover:scale-[1.02] transition-all duration-300 overflow-hidden ${feature.span}`}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-[oklch(0.62_0.19_260/0.02)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                <div className="relative z-10">
                  <div className="p-2.5 rounded-xl bg-[oklch(0.62_0.19_260/0.1)] w-fit mb-4">
                    <Icon className="w-5 h-5 text-[oklch(0.62_0.19_260)]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-[oklch(0.97_0_0)] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[oklch(0.55_0_0)] text-sm leading-relaxed">{feature.desc}</p>

                  {/* Interactive visuals */}
                  {feature.visual === "search" && <LiveBrandSearch />}
                  {feature.visual === "ads" && <AdCreativePreview />}
                  {feature.visual === "score" && <AnimatedOpportunityScore />}
                  {feature.visual === "trends" && <TrendChart />}
                  {feature.visual === "compare" && (
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {[{ name: "Calendly", mrr: "$48K" }, { name: "Loom", mrr: "$32K" }].map((brand) => (
                        <div
                          key={brand.name}
                          className="px-3 py-2 rounded-lg bg-[oklch(0.12_0.01_260)] border border-[oklch(0.18_0.015_260)] text-center"
                        >
                          <p className="text-xs text-[oklch(0.45_0_0)]">{brand.name}</p>
                          <p className="text-sm font-mono text-[oklch(0.97_0_0)] mt-1">
                            {brand.mrr}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {feature.visual === "picks" && (
                    <div className="mt-4 flex items-center gap-2">
                      {["Ontem", "Hoje", "Amanha"].map((day, i) => (
                        <span
                          key={day}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                            i === 1
                              ? "bg-[oklch(0.62_0.19_260/0.15)] text-[oklch(0.62_0.19_260)] border border-[oklch(0.62_0.19_260/0.3)]"
                              : "bg-[oklch(0.12_0.01_260)] text-[oklch(0.45_0_0)]"
                          }`}
                        >
                          {day}
                        </span>
                      ))}
                    </div>
                  )}
                  {feature.visual === "analysis" && (
                    <div className="mt-4 space-y-2">
                      {[
                        { label: "Google Ads", val: "Active" },
                        { label: "App Store", val: "Ranked #12" },
                        { label: "YouTube", val: "34 Ads" },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-[oklch(0.45_0_0)]">{item.label}</span>
                          <span className="text-[oklch(0.75_0_0)] font-mono">{item.val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {feature.visual === "alerts" && (
                    <div className="mt-4 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[oklch(0.62_0.19_260)] pulse-glow" />
                      <span className="text-xs text-[oklch(0.55_0_0)]">
                        3 novos alertas hoje
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
