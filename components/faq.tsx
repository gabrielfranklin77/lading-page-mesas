"use client"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "O que e o MySAAS exatamente?",
    answer:
      "O MySAAS e uma plataforma de inteligencia competitiva para o mercado SaaS. Ele permite que voce pesquise, analise e descubra oportunidades lucrativas entre mais de 240.000 marcas SaaS globais, usando dados de receita, criativos de ads, benchmarks e IA estrategica.",
  },
  {
    question: "Como funciona o ATLAS, o assistente de IA?",
    answer:
      "O ATLAS e nosso assistente de IA que faz um onboarding personalizado com 10 perguntas para entender seu perfil. Ele opera em 4 modos (Educacional, Operacional, Estrategico e Executivo) e entrega insights em portugues, com analise de mercado baseada nos seus objetivos e experiencia.",
  },
  {
    question: "De onde vem os dados das marcas SaaS?",
    answer:
      "Agregamos dados de multiplas fontes confiave is, incluindo plataformas de ads (Facebook/Meta, Google Ads), app stores (iOS e Google Play), YouTube e ferramentas de SEO. Todos os dados sao atualizados regularmente para garantir precisao.",
  },
  {
    question: "Posso cancelar a qualquer momento?",
    answer:
      "Sim, voce pode cancelar sua assinatura a qualquer momento sem compromisso. O cancelamento entra em vigor no final do periodo de cobranca atual, e voce mantem acesso ate la.",
  },
  {
    question: "O que sao as Escolhas do Editor?",
    answer:
      "As Escolhas do Editor sao uma curadoria diaria automatizada de micro-SaaS B2C selecionados por criterios rigorosos como MRR, duracao de campanha e presenca mobile. Cada pick vem com analise gerada por IA incluindo manchete, pontos fortes e estrategias sugeridas.",
  },
  {
    question: "O MySAAS funciona para qualquer tipo de SaaS?",
    answer:
      "Sim. Nossa base de dados cobre SaaS B2B e B2C em diversas categorias e mais de 50 paises. Voce pode filtrar por segmento especifico, faixa de receita, tipo de modelo de negocio e muito mais.",
  },
  {
    question: "Como funciona a comparacao de marcas?",
    answer:
      "Voce pode comparar ate 4 marcas lado a lado com metricas detalhadas de desempenho, incluindo receita estimada, gastos com ads, crescimento e nosso exclusivo AI Opportunity Score que pontua cada marca de 0 a 100.",
  },
  {
    question: "Tem algum plano gratuito?",
    answer:
      "Sim, oferecemos um plano gratuito com acesso limitado as funcionalidades principais. E perfeito para explorar a plataforma e entender o valor antes de fazer upgrade para um plano pago com recursos completos.",
  },
]

export function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.62_0.19_260/0.1)] border border-[oklch(0.62_0.19_260/0.2)] mb-6">
            <span className="text-sm text-[oklch(0.62_0.19_260)] font-medium">FAQ</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[oklch(0.97_0_0)] mb-4"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Perguntas frequentes
          </h2>
          <p className="text-[oklch(0.55_0_0)] text-lg">
            Tudo que voce precisa saber sobre o MySAAS.
          </p>
        </motion.div>

        <div ref={ref} className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === index
                  ? "bg-[oklch(0.10_0.015_260)] border-[oklch(0.62_0.19_260/0.2)]"
                  : "bg-[oklch(0.08_0.01_260)] border-[oklch(0.18_0.015_260)] hover:border-[oklch(0.25_0.015_260)]"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span
                  className={`text-base font-medium pr-4 ${
                    openIndex === index
                      ? "text-[oklch(0.97_0_0)]"
                      : "text-[oklch(0.75_0_0)]"
                  }`}
                >
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <ChevronDown
                    className={`w-5 h-5 ${
                      openIndex === index
                        ? "text-[oklch(0.62_0.19_260)]"
                        : "text-[oklch(0.45_0_0)]"
                    }`}
                  />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-[oklch(0.55_0_0)] text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
