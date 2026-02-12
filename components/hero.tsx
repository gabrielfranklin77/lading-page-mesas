"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { ArrowRight, Search, TrendingUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SaaSDiscoveryMarquee } from "@/components/saas-discovery-marquee"
import Image from "next/image"

const platforms = [
  { name: "Meta", logo: "/logos/meta.png" },
  { name: "Google Ads", logo: "/logos/google-ads.png" },
  { name: "YouTube Ads", logo: "/logos/youtube-ads.png" },
  { name: "App Store", logo: "/logos/app-store.png" },
  { name: "Google Play", logo: "/logos/google-play.png" },
  { name: "Google Trends", logo: "/logos/google-trends.png" },
  { name: "OpenAI", logo: "/logos/openai.png" },
]

const avatars = [
  "/professional-headshot-1.png",
  "/professional-headshot-2.png",
  "/professional-headshot-3.png",
  "/professional-headshot-4.png",
  "/professional-headshot-5.png",
]

const textRevealVariants = {
  hidden: { y: "100%" },
  visible: (i: number) => ({
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.1,
    },
  }),
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <span ref={ref} className="tabular-nums">
      {new Intl.NumberFormat("pt-BR").format(count)}
      {suffix}
    </span>
  )
}

function LiveSearchDemo() {
  const [currentQuery, setCurrentQuery] = useState(0)
  const queries = [
    "project management SaaS...",
    "email marketing tools...",
    "CRM B2B micro-SaaS...",
    "fitness app subscription...",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuery((prev) => (prev + 1) % queries.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [queries.length])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9 }}
      className="relative max-w-xl mx-auto mt-10"
    >
      <div className="relative flex items-center gap-3 px-5 py-4 rounded-2xl bg-[oklch(0.10_0.015_260)] border border-[oklch(0.20_0.015_260)] blue-glow">
        <Search className="w-5 h-5 text-[oklch(0.62_0.19_260)] shrink-0" />
        <motion.span
          key={currentQuery}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="text-[oklch(0.45_0_0)] text-sm sm:text-base"
        >
          {queries[currentQuery]}
        </motion.span>
        <div className="absolute right-3 flex items-center gap-2">
          <kbd className="hidden sm:inline-flex px-2 py-1 text-xs bg-[oklch(0.15_0.01_260)] border border-[oklch(0.20_0.015_260)] rounded text-[oklch(0.45_0_0)] font-mono">
            {"/"}
          </kbd>
        </div>
      </div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center px-4 pt-28 pb-0 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[oklch(0.07_0.01_260)] pointer-events-none" />

      {/* Radial blue glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[oklch(0.62_0.19_260/0.06)] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[oklch(0.62_0.19_260/0.08)] rounded-full blur-2xl pointer-events-none" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.62 0.19 260 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.62 0.19 260 / 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.3)] mb-8"
        >
          <Sparkles className="w-4 h-4 text-[oklch(0.62_0.19_260)]" />
          <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">
            Powered by ATLAS AI
          </span>
        </motion.div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-[oklch(0.97_0_0)] mb-6"
          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
        >
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              variants={textRevealVariants}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              Descubra SaaS
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block gradient-text"
              variants={textRevealVariants}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              Lucrativas. Clone.
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block text-[oklch(0.45_0_0)]"
              variants={textRevealVariants}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              Escale.
            </motion.span>
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-base sm:text-lg text-[oklch(0.55_0_0)] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Acesse dados de{" "}
          <span className="text-[oklch(0.97_0_0)] font-semibold">240.000+ marcas SaaS</span>,
          analise criativos de ads, compare concorrentes e receba oportunidades
          validadas pela nossa IA estrategica.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <Button
            size="lg"
            className="shimmer-btn bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] hover:bg-[oklch(0.55_0.19_260)] rounded-full px-8 h-13 text-base font-medium shadow-lg shadow-[oklch(0.62_0.19_260/0.25)]"
          >
            Comecar Gratis
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8 h-13 text-base font-medium border-[oklch(0.20_0.015_260)] text-[oklch(0.75_0_0)] hover:bg-[oklch(0.12_0.01_260)] hover:text-[oklch(0.97_0_0)] hover:border-[oklch(0.30_0.015_260)] bg-transparent"
          >
            Ver Demonstracao
          </Button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-3 gap-6 max-w-lg mx-auto mb-8"
        >
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-[oklch(0.97_0_0)]">
              <AnimatedCounter target={240} suffix="K+" />
            </div>
            <p className="text-xs sm:text-sm text-[oklch(0.45_0_0)] mt-1">Marcas SaaS</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-2xl sm:text-3xl font-bold text-[oklch(0.97_0_0)]">
              <TrendingUp className="w-5 h-5 text-[oklch(0.62_0.19_260)]" />
              <AnimatedCounter target={98} suffix="%" />
            </div>
            <p className="text-xs sm:text-sm text-[oklch(0.45_0_0)] mt-1">Precisao</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-[oklch(0.97_0_0)]">
              <AnimatedCounter target={50} suffix="+" />
            </div>
            <p className="text-xs sm:text-sm text-[oklch(0.45_0_0)] mt-1">Paises</p>
          </div>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col items-center gap-4 mb-6"
        >
          <div className="flex items-center -space-x-3">
            {avatars.map((avatar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                className="relative"
              >
                <img
                  src={avatar || "/placeholder.svg"}
                  alt=""
                  className="w-10 h-10 rounded-full border-2 border-[oklch(0.07_0.01_260)] object-cover"
                />
              </motion.div>
            ))}
          </div>
          <p className="text-sm text-[oklch(0.45_0_0)]">
            Usado por{" "}
            <span className="text-[oklch(0.75_0_0)] font-medium">2.000+</span>{" "}
            empreendedores digitais
          </p>
        </motion.div>

        {/* Dados integrados das maiores plataformas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-col items-center gap-6 mt-12 mb-4"
        >
          <div className="relative">
            <Image
              src="/logos/mysaas.png"
              alt="MySAAS"
              width={306}
              height={85}
              className="h-20 w-auto object-contain"
            />
            <div className="absolute inset-0 blur-3xl bg-[oklch(0.62_0.19_260/0.15)] -z-10 scale-150" />
          </div>
          <p className="text-sm uppercase tracking-[0.2em] font-medium text-[oklch(0.62_0.19_260)]">
            Dados integrados das maiores plataformas
          </p>
          <div className="w-full max-w-6xl mx-auto overflow-hidden mt-4 relative">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[oklch(0.07_0.01_260)] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[oklch(0.07_0.01_260)] to-transparent z-10" />
            <div className="flex gap-16 animate-marquee-platforms">
              {[...platforms, ...platforms].map((platform, index) => (
                <div
                  key={`${platform.name}-${index}`}
                  className="group flex items-center justify-center flex-shrink-0"
                >
                  <Image
                    src={platform.logo || "/placeholder.svg"}
                    alt={platform.name}
                    width={160}
                    height={48}
                    className="h-12 w-auto object-contain opacity-40 group-hover:opacity-90 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Live search demo */}
        <LiveSearchDemo />
      </div>

      {/* SaaS Discovery Marquee - like Proven SaaS */}
      <div className="relative z-10 w-full mt-12">
        <SaaSDiscoveryMarquee />
      </div>
    </section>
  )
}
