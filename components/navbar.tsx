"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Funcionalidades", href: "#features" },
  { label: "Como Funciona", href: "#how-it-works" },
  { label: "Preco", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl"
    >
      <nav className="relative flex items-center justify-between px-5 py-3 rounded-full bg-[oklch(0.08_0.01_260/0.8)] backdrop-blur-xl border border-[oklch(0.20_0.015_260)]">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[oklch(0.62_0.19_260)] flex items-center justify-center">
            <span className="text-[oklch(0.98_0_0)] font-bold text-sm">M</span>
          </div>
          <span className="font-bold text-[oklch(0.97_0_0)] text-lg tracking-tight hidden sm:block">
            My<span className="text-[oklch(0.62_0.19_260)]">SAAS</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-1 relative">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="relative px-4 py-2 text-sm text-[oklch(0.55_0_0)] hover:text-[oklch(0.97_0_0)] transition-colors"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {hoveredIndex === index && (
                <motion.div
                  layoutId="navbar-hover"
                  className="absolute inset-0 bg-[oklch(0.15_0.01_260)] rounded-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-[oklch(0.55_0_0)] hover:text-[oklch(0.97_0_0)] hover:bg-[oklch(0.15_0.01_260)]"
          >
            Entrar
          </Button>
          <Button
            size="sm"
            className="shimmer-btn bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] hover:bg-[oklch(0.55_0.19_260)] rounded-full px-5 font-medium"
          >
            Comecar Gratis
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-[oklch(0.55_0_0)] hover:text-[oklch(0.97_0_0)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 mt-2 p-4 rounded-2xl bg-[oklch(0.08_0.01_260/0.95)] backdrop-blur-xl border border-[oklch(0.20_0.015_260)]"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-3 text-sm text-[oklch(0.55_0_0)] hover:text-[oklch(0.97_0_0)] hover:bg-[oklch(0.15_0.01_260)] rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <hr className="border-[oklch(0.20_0.015_260)] my-2" />
            <Button
              variant="ghost"
              className="justify-start text-[oklch(0.55_0_0)] hover:text-[oklch(0.97_0_0)]"
            >
              Entrar
            </Button>
            <Button className="shimmer-btn bg-[oklch(0.62_0.19_260)] text-[oklch(0.98_0_0)] hover:bg-[oklch(0.55_0.19_260)] rounded-full">
              Comecar Gratis
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
