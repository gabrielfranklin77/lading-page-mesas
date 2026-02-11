"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const dataSources = [
  { name: "Facebook Ads" },
  { name: "Google Ads" },
  { name: "App Store" },
  { name: "Google Play" },
  { name: "YouTube" },
  { name: "DataForSEO" },
  { name: "Meta Ads" },
  { name: "OpenAI" },
]

export function LogoMarquee() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-16 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="text-sm text-[oklch(0.45_0_0)] uppercase tracking-wider font-medium">
          Dados integrados das maiores plataformas
        </p>
      </motion.div>

      <div className="relative">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />

        {/* Marquee container */}
        <div className="flex animate-marquee">
          {[...dataSources, ...dataSources].map((source, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[180px] h-16 mx-6 opacity-40 hover:opacity-80 transition-all duration-300"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[oklch(0.15_0.01_260)] border border-[oklch(0.20_0.015_260)] flex items-center justify-center">
                  <span className="text-xs font-bold text-[oklch(0.62_0.19_260)]">
                    {source.name[0]}
                  </span>
                </div>
                <span
                  className="font-medium text-[oklch(0.55_0_0)] text-sm"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {source.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
