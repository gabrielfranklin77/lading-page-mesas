"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 px-4">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto relative"
      >
        {/* Background card with blue glow */}
        <div className="relative p-12 sm:p-16 rounded-3xl bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)] overflow-hidden text-center">
          {/* Blue glow background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[oklch(0.62_0.19_260/0.08)] rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.3)] mb-8">
              <Zap className="w-4 h-4 text-[oklch(0.62_0.19_260)]" />
              <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">
                Comece em menos de 2 minutos
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-6 tracking-tight"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Pare de adivinhar.
              <br />
              <span className="gradient-text">Comece a descobrir.</span>
            </h2>
            <p className="text-lg text-[oklch(0.55_0_0)] mb-10 max-w-2xl mx-auto leading-relaxed">
              Junte-se a milhares de empreendedores que ja estao usando inteligencia de
              dados para encontrar e lancar SaaS lucrativas. Gratis para comecar.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="shimmer-btn bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] hover:bg-[oklch(0.55_0.19_260)] rounded-full px-8 h-14 text-base font-medium shadow-lg shadow-[oklch(0.62_0.19_260/0.3)]"
              >
                Criar Conta Gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 h-14 text-base font-medium border-[oklch(0.20_0.015_260)] text-[oklch(0.75_0_0)] hover:bg-[oklch(0.12_0.01_260)] hover:text-[oklch(0.97_0_0)] hover:border-[oklch(0.30_0.015_260)] bg-transparent"
              >
                Agendar Demo
              </Button>
            </div>

            <p className="mt-8 text-sm text-[oklch(0.35_0_0)]">
              Gratis para sempre no plano Free. Planos Pro a partir de R$77/mes.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
