"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Lucas Ferreira",
    role: "Fundador, PixelFlow SaaS",
    avatar: "/professional-headshot-1.png",
    quote:
      "Encontrei minha ideia de SaaS no MySAAS em menos de 2 horas. O ATLAS me mostrou exatamente o nicho e a estrategia. Hoje faturo R$47K/mes.",
    highlight: "R$47K/mes de faturamento",
  },
  {
    name: "Ana Carolina Silva",
    role: "CEO, MetricHub",
    avatar: "/professional-headshot-2.png",
    quote:
      "A galeria de criativos mudou completamente nossa estrategia de ads. Conseguimos reduzir o CPA em 62% analisando o que ja funciona no mercado.",
    highlight: "62% de reducao no CPA",
  },
  {
    name: "Rafael Mendes",
    role: "Co-founder, TaskMaster",
    avatar: "/professional-headshot-3.png",
    quote:
      "As Escolhas do Editor sao ouro puro. Recebi uma oportunidade que validei em 3 dias e lancei em 2 semanas. O ROI foi absurdo.",
    highlight: "SaaS lancado em 2 semanas",
  },
  {
    name: "Mariana Costa",
    role: "Growth Lead, StartupBR",
    avatar: "/professional-headshot-4.png",
    quote:
      "Comparar marcas lado a lado com o AI Score e como ter um consultor estrategico 24/7. Tomamos decisoes 10x mais rapidas agora.",
    highlight: "Decisoes 10x mais rapidas",
  },
  {
    name: "Pedro Almeida",
    role: "Empreendedor Serial",
    avatar: "/professional-headshot-5.png",
    quote:
      "Ja lancei 3 micro-SaaS usando insights do MySAAS. A plataforma literalmente paga a si mesma no primeiro mes de uso.",
    highlight: "3 micro-SaaS lancados",
  },
  {
    name: "Julia Santos",
    role: "Product Manager, NovaTech",
    avatar: "/professional-headshot-1.png",
    quote:
      "O painel de tendencias me mostrou um mercado que ninguem estava olhando. 6 meses depois, somos lideres nesse segmento.",
    highlight: "Lider de segmento em 6 meses",
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] mb-6">
            <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">
              Depoimentos
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-4"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Resultados reais de
            <br />
            <span className="gradient-text">empreendedores reais</span>
          </h2>
          <p className="text-[oklch(0.55_0_0)] max-w-2xl mx-auto text-lg">
            Veja como empreendedores estao usando o MySAAS para encontrar e lancar
            SaaS lucrativas.
          </p>
        </motion.div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group p-6 rounded-2xl bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.62_0.19_260/0.3)] transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[oklch(0.75_0.15_85)] fill-[oklch(0.75_0.15_85)]"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[oklch(0.75_0_0)] text-sm leading-relaxed mb-4">
                {`"${t.quote}"`}
              </p>

              {/* Highlight badge */}
              <div className="inline-flex px-3 py-1.5 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] mb-5">
                <span className="text-xs font-medium text-[oklch(0.62_0.19_260)]">
                  {t.highlight}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[oklch(0.18_0.015_260)]">
                <img
                  src={t.avatar || "/placeholder.svg"}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-[oklch(0.20_0.015_260)]"
                />
                <div>
                  <p className="text-sm font-medium text-[oklch(0.97_0_0)]">{t.name}</p>
                  <p className="text-xs text-[oklch(0.45_0_0)]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
