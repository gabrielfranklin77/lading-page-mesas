"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Free",
    description: "Para explorar a plataforma e validar o valor",
    price: { monthly: 0, yearly: 0 },
    features: [
      "Pesquisa limitada de marcas",
      "5 buscas por dia",
      "Dados basicos de marca",
      "Acesso ao ATLAS (limitado)",
      "1 Editor's Pick por dia",
    ],
    cta: "Comecar Gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    description: "Para empreendedores que querem encontrar oportunidades",
    price: { monthly: 97, yearly: 77 },
    features: [
      "Pesquisa ilimitada de marcas",
      "Galeria completa de criativos",
      "Comparacao de ate 4 marcas",
      "ATLAS com todos os modos",
      "Editor's Picks ilimitados",
      "Painel de tendencias",
      "Alertas de marcas",
      "Analise detalhada completa",
    ],
    cta: "Comecar Teste Gratis",
    highlighted: true,
  },
  {
    name: "Business",
    description: "Para times e agencias com necessidades avancadas",
    price: { monthly: 247, yearly: 197 },
    features: [
      "Tudo do plano Pro",
      "API de acesso completo",
      "Dados de Google Ads e YouTube",
      "Dados de App Store e Google Play",
      "Suporte prioritario",
      "Webhooks personalizados",
      "Exportacao de dados",
      "Onboarding dedicado",
    ],
    cta: "Falar com Vendas",
    highlighted: false,
  },
]

function BorderBeam() {
  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
      <div
        className="absolute w-24 h-24 bg-[oklch(0.62_0.19_260/0.3)] blur-xl border-beam"
        style={{
          offsetPath: "rect(0 100% 100% 0 round 16px)",
        }}
      />
    </div>
  )
}

export function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")

  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] mb-6">
            <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">Precos</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.97_0_0)] mb-4"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Investimento que se paga
            <br />
            <span className="gradient-text">no primeiro mes</span>
          </h2>
          <p className="text-[oklch(0.55_0_0)] max-w-2xl mx-auto mb-8 text-lg">
            Comece gratis e escale conforme suas necessidades. Sem taxas ocultas.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 rounded-full bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)]">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                billingCycle === "monthly" ? "text-[oklch(0.97_0_0)]" : "text-[oklch(0.45_0_0)]"
              }`}
            >
              {billingCycle === "monthly" && (
                <motion.div
                  layoutId="billing-toggle"
                  className="absolute inset-0 bg-[oklch(0.15_0.01_260)] rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">Mensal</span>
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                billingCycle === "yearly" ? "text-[oklch(0.97_0_0)]" : "text-[oklch(0.45_0_0)]"
              }`}
            >
              {billingCycle === "yearly" && (
                <motion.div
                  layoutId="billing-toggle"
                  className="absolute inset-0 bg-[oklch(0.15_0.01_260)] rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">Anual</span>
              <span className="relative z-10 ml-2 px-2 py-0.5 text-xs bg-[oklch(0.62_0.19_260/0.2)] text-[oklch(0.62_0.19_260)] rounded-full">
                -20%
              </span>
            </button>
          </div>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className={`relative p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                plan.highlighted
                  ? "bg-[oklch(0.10_0.015_260)] border-[oklch(0.62_0.19_260/0.3)]"
                  : "bg-[oklch(0.08_0.01_260)] border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.25_0.015_260)]"
              }`}
            >
              {plan.highlighted && <BorderBeam />}

              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] text-xs font-medium rounded-full">
                  Mais Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[oklch(0.97_0_0)] mb-2">{plan.name}</h3>
                <p className="text-[oklch(0.45_0_0)] text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-[oklch(0.97_0_0)]">
                    R${plan.price[billingCycle]}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="text-[oklch(0.45_0_0)] text-sm">/mes</span>
                  )}
                </div>
                {billingCycle === "yearly" && plan.price.yearly > 0 && (
                  <p className="text-xs text-[oklch(0.35_0_0)] mt-1">
                    Cobrado anualmente (R${plan.price.yearly * 12}/ano)
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-[oklch(0.75_0_0)]">
                    <Check
                      className={`w-4 h-4 shrink-0 ${
                        plan.highlighted
                          ? "text-[oklch(0.62_0.19_260)]"
                          : "text-[oklch(0.45_0_0)]"
                      }`}
                      strokeWidth={1.5}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full rounded-full ${
                  plan.highlighted
                    ? "shimmer-btn bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] hover:bg-[oklch(0.55_0.19_260)]"
                    : "bg-[oklch(0.15_0.01_260)] text-[oklch(0.97_0_0)] hover:bg-[oklch(0.20_0.01_260)] border border-[oklch(0.20_0.015_260)]"
                }`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
