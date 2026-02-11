"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const platforms = [
  { name: "Meta", logo: "/logos/meta.jpg" },
  { name: "Google Ads", logo: "/logos/google-ads.jpg" },
  { name: "YouTube Ads", logo: "/logos/youtube-ads.jpg" },
  { name: "App Store", logo: "/logos/app-store.jpg" },
  { name: "Google Play", logo: "/logos/google-play.jpg" },
  { name: "Google Trends", logo: "/logos/google-trends.jpg" },
  { name: "OpenAI", logo: "/logos/openai.jpg" },
]

export function LogoMarquee() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 overflow-hidden">
      {/* MySAAS Logo + Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-6 mb-14"
      >
        <div className="relative">
          <Image
            src="/logos/mysaas.png"
            alt="MySAAS"
            width={180}
            height={50}
            className="h-12 w-auto object-contain"
          />
          {/* Glow behind logo */}
          <div className="absolute inset-0 blur-3xl bg-[oklch(0.62_0.19_260/0.15)] -z-10 scale-150" />
        </div>
        <div className="text-center max-w-lg">
          <p className="text-sm uppercase tracking-[0.2em] font-medium text-[oklch(0.62_0.19_260)]">
            Dados integrados das maiores plataformas
          </p>
          <p className="text-[oklch(0.40_0_0)] text-sm mt-2">
            Agregamos dados de 7+ fontes para oferecer a visao mais completa do mercado SaaS
          </p>
        </div>
      </motion.div>

      {/* Platform Logos Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative"
      >
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[oklch(0.07_0.01_260)] to-transparent z-10 pointer-events-none" />

        {/* Marquee */}
        <div className="flex animate-marquee">
          {[...platforms, ...platforms, ...platforms].map((platform, index) => (
            <div
              key={`${platform.name}-${index}`}
              className="group flex-shrink-0 mx-6 flex items-center justify-center"
            >
              <div className="flex items-center gap-3 px-6 py-3 rounded-xl border border-transparent hover:border-[oklch(0.20_0.015_260)] hover:bg-[oklch(0.10_0.015_260/0.5)] transition-all duration-300">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[oklch(0.12_0.01_260)] flex items-center justify-center">
                  <Image
                    src={platform.logo || "/placeholder.svg"}
                    alt={platform.name}
                    width={40}
                    height={40}
                    className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
                <span className="text-sm font-medium text-[oklch(0.40_0_0)] group-hover:text-[oklch(0.70_0_0)] transition-colors duration-300 whitespace-nowrap">
                  {platform.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Divider line */}
      <div className="max-w-5xl mx-auto mt-16 px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[oklch(0.20_0.015_260)] to-transparent" />
      </div>
    </section>
  )
}
