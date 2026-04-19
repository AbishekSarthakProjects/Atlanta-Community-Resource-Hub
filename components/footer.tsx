"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const footerLinks = [
  { label: "Featured", href: "#featured" },
  { label: "Directory", href: "#resources" },
  { label: "Events", href: "#events" },
  { label: "Partners", href: "#partners" },
]

export function Footer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [150, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const letterSpacing = useTransform(
    scrollYProgress,
    [0, 1],
    ["-0.02em", "0.05em"]
  )

  return (
    <footer
      ref={containerRef}
      id="contact"
      className="bg-card py-32 lg:py-48 overflow-hidden"
    >
      <div className="px-6 md:px-12 lg:px-16">
        {/* Large CTA Text */}
        <motion.div style={{ y, opacity }} className="mb-32 lg:mb-48">
          <motion.h2
            style={{ letterSpacing }}
            className="text-[clamp(4rem,15vw,14rem)] font-light leading-[0.9] tracking-[-0.03em] text-foreground"
          >
            {"Let's"}
          </motion.h2>
          <motion.h2
            style={{ letterSpacing }}
            className="text-[clamp(4rem,15vw,14rem)] font-light leading-[0.9] tracking-[-0.03em] text-foreground"
          >
            Connect
          </motion.h2>
          <motion.h2
            style={{ letterSpacing }}
            className="text-[clamp(4rem,15vw,14rem)] font-light leading-[0.9] tracking-[-0.03em] text-foreground/20"
          >
            Atlanta
          </motion.h2>
        </motion.div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4">
              Serving
            </p>
            <p className="text-foreground text-lg font-light">
              Atlanta neighborhoods
            </p>
            <p className="text-foreground text-lg font-light">citywide</p>
            <p className="text-foreground/50 text-lg font-light">Georgia, USA</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4">
              Contact
            </p>
            <a
              href="mailto:hello@atlhub.org"
              className="group flex items-center gap-2 text-foreground text-lg font-light hover:text-foreground/50 transition-colors mb-2"
            >
              hello@atlhub.org
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="tel:+14045551234"
              className="text-foreground text-lg font-light hover:text-foreground/50 transition-colors block"
            >
              +1 404 555 1234
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4">
              Navigation
            </p>
            <div className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-foreground text-lg font-light hover:text-foreground/50 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4">
              Social
            </p>
            <div className="flex flex-col gap-2">
              {["Instagram", "Twitter", "Facebook", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-foreground text-lg font-light hover:text-foreground/50 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-8 border-t border-foreground/10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <p className="text-foreground/30 text-xs uppercase tracking-[0.3em]">
              © {new Date().getFullYear()} Atlanta Resource Hub
            </p>
            <div className="flex gap-8">
              <a
                href="#"
                className="text-foreground/30 text-xs uppercase tracking-[0.3em] hover:text-foreground transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-foreground/30 text-xs uppercase tracking-[0.3em] hover:text-foreground transition-colors"
              >
                Terms
              </a>
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-foreground/30 text-xs uppercase tracking-[0.3em] hover:text-foreground transition-colors"
            >
              Back to Top
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
