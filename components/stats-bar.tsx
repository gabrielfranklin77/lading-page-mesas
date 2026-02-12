"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Database, Globe, Cpu, TrendingUp } from "lucide-react"

function Counter({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number
  suffix?: string
  prefix?: string
}) {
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
      {prefix}
      {new Intl.NumberFormat("pt-BR").format(count)}
      {suffix}
    </span>
  )
}

const stats = [
  {
    icon: Database,
    value: 240000,
    suffix: "+",
    label: "Marcas SaaS indexadas",
  },
  {
    icon: Globe,
    value: 52,
    suffix: "",
    label: "Paises cobertos",
  },
  {
    icon: Cpu,
    value: 15,
    suffix: "M+",
    label: "Criativos analisados",
  },
  {
    icon: TrendingUp,
    value: 98,
    suffix: "%",
    label: "Precisao dos dados",
  },
]

export function StatsBar() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section ref={ref} className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)]"
              >
                <div className="p-2.5 rounded-xl bg-[oklch(0.62_0.19_260/0.1)] mb-3">
                  <Icon className="w-5 h-5 text-[oklch(0.62_0.19_260)]" strokeWidth={1.5} />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-[oklch(0.97_0_0)] mb-1">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-xs sm:text-sm text-[oklch(0.45_0_0)]">{stat.label}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
