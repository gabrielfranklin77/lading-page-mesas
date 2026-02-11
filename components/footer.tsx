"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const footerLinks = {
  Produto: ["Funcionalidades", "Precos", "ATLAS IA", "Changelog", "API"],
  Recursos: ["Documentacao", "Guias", "Blog", "Comunidade", "Status"],
  Empresa: ["Sobre", "Carreiras", "Parceiros", "Contato"],
  Legal: ["Privacidade", "Termos", "Seguranca", "Cookies"],
}

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer ref={ref} className="border-t border-[oklch(0.18_0.015_260)] bg-[oklch(0.05_0.01_260)]">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-8"
        >
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[oklch(0.62_0.19_260)] flex items-center justify-center">
                <span className="text-[oklch(0.98_0_0)] font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-[oklch(0.97_0_0)] text-lg">
                My<span className="text-[oklch(0.62_0.19_260)]">SAAS</span>
              </span>
            </a>
            <p className="text-sm text-[oklch(0.45_0_0)] mb-4 leading-relaxed">
              Inteligencia competitiva para o mercado SaaS. Descubra, analise e lance.
            </p>
            {/* System Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[oklch(0.10_0.015_260)] border border-[oklch(0.18_0.015_260)]">
              <span className="w-2 h-2 rounded-full bg-[oklch(0.70_0.17_150)] pulse-glow" />
              <span className="text-xs text-[oklch(0.45_0_0)]">Todos os Sistemas Online</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-[oklch(0.97_0_0)] mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[oklch(0.45_0_0)] hover:text-[oklch(0.75_0_0)] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-8 border-t border-[oklch(0.18_0.015_260)] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-[oklch(0.35_0_0)]">
            &copy; {new Date().getFullYear()} MySAAS. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[oklch(0.45_0_0)] hover:text-[oklch(0.75_0_0)] transition-colors">
              Twitter
            </a>
            <a href="#" className="text-sm text-[oklch(0.45_0_0)] hover:text-[oklch(0.75_0_0)] transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-sm text-[oklch(0.45_0_0)] hover:text-[oklch(0.75_0_0)] transition-colors">
              Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
