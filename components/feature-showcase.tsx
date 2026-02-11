"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Search, Brain, BarChart3, Sparkles } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Descubra",
    headline: "Encontre SaaS lucrativas em segundos",
    description:
      "Pesquise por nome, categoria ou pais entre 240.000+ marcas. Acesse dados de receita estimada, MRR, gastos com ads e metricas de crescimento instantaneamente.",
    highlights: [
      "Banco de dados com 240K+ marcas",
      "Filtros avancados por categoria e pais",
      "Dados de receita e MRR em tempo real",
      "Metricas de gastos com ads",
    ],
  },
  {
    number: "02",
    icon: Brain,
    title: "Analise",
    headline: "IA que entende seu perfil e mercado",
    description:
      "O ATLAS, nosso assistente de IA, faz um onboarding completo com voce, classifica seu perfil e entrega insights personalizados com analise de mercado em portugues.",
    highlights: [
      "Onboarding inteligente com 10 perguntas",
      "4 modos: Educacional, Operacional, Estrategico, Executivo",
      "Insights personalizados por perfil",
      "Pontuacao de oportunidade 0-100",
    ],
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Compare",
    headline: "Benchmarks lado a lado em tempo real",
    description:
      "Compare ate 4 marcas simultaneamente com metricas de desempenho, AI Opportunity Score e timeline de campanhas para tomar decisoes baseadas em dados.",
    highlights: [
      "Comparacao de ate 4 marcas",
      "AI Opportunity Score exclusivo",
      "Timeline de campanhas completa",
      "Benchmark por categoria",
    ],
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Execute",
    headline: "Oportunidades validadas todos os dias",
    description:
      "Receba curadoria diaria de micro-SaaS B2C selecionados por criterios como MRR, duracao de campanha e presenca mobile, com analise completa gerada por IA.",
    highlights: [
      "Curadoria diaria automatizada",
      "Analise com pontos fortes e estrategias",
      "Alertas de marcas favoritas",
      "Feed de atividades e insights",
    ],
  },
]

export function FeatureShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] mb-6">
            <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">
              Como Funciona
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-4"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Do zero ao SaaS lucrativo
            <br />
            <span className="gradient-text">em 4 passos</span>
          </h2>
          <p className="text-[oklch(0.55_0_0)] max-w-2xl mx-auto text-lg">
            Um processo simples e validado para encontrar, analisar e executar
            oportunidades no mercado SaaS.
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Steps nav */}
          <div className="space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.button
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    activeStep === index
                      ? "bg-[oklch(0.62_0.19_260/0.08)] border-[oklch(0.62_0.19_260/0.3)]"
                      : "bg-[oklch(0.10_0.015_260)] border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.25_0.015_260)]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-2.5 rounded-xl shrink-0 ${
                        activeStep === index
                          ? "bg-[oklch(0.62_0.19_260/0.2)]"
                          : "bg-[oklch(0.15_0.01_260)]"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          activeStep === index
                            ? "text-[oklch(0.62_0.19_260)]"
                            : "text-[oklch(0.45_0_0)]"
                        }`}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span
                          className={`text-xs font-mono ${
                            activeStep === index
                              ? "text-[oklch(0.62_0.19_260)]"
                              : "text-[oklch(0.35_0_0)]"
                          }`}
                        >
                          {step.number}
                        </span>
                        <h3
                          className={`text-base font-semibold ${
                            activeStep === index
                              ? "text-[oklch(0.97_0_0)]"
                              : "text-[oklch(0.65_0_0)]"
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>
                      <p
                        className={`text-sm truncate ${
                          activeStep === index
                            ? "text-[oklch(0.55_0_0)]"
                            : "text-[oklch(0.35_0_0)]"
                        }`}
                      >
                        {step.headline}
                      </p>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Active step detail */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-8 rounded-2xl bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)] lg:sticky lg:top-24"
          >
            <span className="text-5xl font-bold text-[oklch(0.62_0.19_260/0.2)] font-mono mb-4 block">
              {steps[activeStep].number}
            </span>
            <h3 className="text-2xl font-bold text-[oklch(0.97_0_0)] mb-3">
              {steps[activeStep].headline}
            </h3>
            <p className="text-[oklch(0.55_0_0)] leading-relaxed mb-6">
              {steps[activeStep].description}
            </p>

            <ul className="space-y-3">
              {steps[activeStep].highlights.map((highlight, i) => (
                <motion.li
                  key={highlight}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.19_260)] shrink-0" />
                  <span className="text-sm text-[oklch(0.75_0_0)]">{highlight}</span>
                </motion.li>
              ))}
            </ul>

            {/* Simulated UI preview */}
            <div className="mt-8 p-4 rounded-xl bg-[oklch(0.08_0.01_260)] border border-[oklch(0.15_0.01_260)]">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-[oklch(0.35_0_0)]" />
                <div className="w-3 h-3 rounded-full bg-[oklch(0.35_0_0)]" />
                <div className="w-3 h-3 rounded-full bg-[oklch(0.35_0_0)]" />
                <div className="flex-1 mx-4 h-5 rounded bg-[oklch(0.12_0.01_260)]" />
              </div>
              <div className="space-y-2">
                <div className="h-3 rounded bg-[oklch(0.12_0.01_260)] w-full" />
                <div className="h-3 rounded bg-[oklch(0.12_0.01_260)] w-4/5" />
                <div className="h-3 rounded bg-[oklch(0.62_0.19_260/0.15)] w-3/5" />
                <div className="flex gap-2 mt-3">
                  <div className="h-8 rounded-lg bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] flex-1" />
                  <div className="h-8 rounded-lg bg-[oklch(0.12_0.01_260)] flex-1" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
