"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

const partners = [
  { name: "United Way of Greater Atlanta", role: "Community Partner" },
  { name: "Atlanta Regional Commission", role: "Government Partner" },
  { name: "Community Foundation for Greater Atlanta", role: "Foundation" },
  { name: "Georgia Center for Nonprofits", role: "Network Partner" },
  { name: "Atlanta Neighborhood Development", role: "Housing Partner" },
]

export function SpreadWord() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Gentler letter spacing animation
  const letterSpacing1 = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["-0.02em", "0.08em", "-0.02em"]
  )
  const letterSpacing2 = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["-0.02em", "0.1em", "-0.02em"]
  )
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-3%"])
  const x2 = useTransform(scrollYProgress, [0, 1], ["0%", "3%"])

  return (
    <section
      ref={containerRef}
      className="py-32 lg:py-48 bg-card overflow-hidden"
    >
      {/* Section Label */}
      <div className="px-6 md:px-12 lg:px-16 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-6"
        >
          <span className="text-foreground/40 text-xs uppercase tracking-[0.4em]">
            Partners
          </span>
          <span className="w-16 h-px bg-foreground/20" />
        </motion.div>
      </div>

      {/* Large Animated Text */}
      <div className="mb-24 lg:mb-36">
        <motion.div style={{ x: x1 }} className="overflow-hidden">
          <motion.h2
            style={{ letterSpacing: letterSpacing1 }}
            className="text-[clamp(4rem,15vw,15rem)] font-light leading-[0.88] tracking-[-0.02em] text-foreground whitespace-nowrap"
          >
            Spread
          </motion.h2>
        </motion.div>
        <motion.div style={{ x: x2 }} className="overflow-hidden">
          <motion.h2
            style={{ letterSpacing: letterSpacing2 }}
            className="text-[clamp(4rem,15vw,15rem)] font-light leading-[0.88] tracking-[-0.02em] text-foreground whitespace-nowrap pl-[8vw]"
          >
            the Word
          </motion.h2>
        </motion.div>
      </div>

      {/* Description & Partners */}
      <div className="px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <p className="text-foreground/50 text-lg lg:text-xl leading-relaxed">
              Learn more about community resources and programs through our
              network of trusted partners and local organizations dedicated to
              strengthening Atlanta neighborhoods.
            </p>
          </motion.div>

          {/* Partner Links */}
          <div className="lg:col-span-6 lg:col-start-7">
            {partners.map((partner, index) => (
              <motion.a
                key={partner.name}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex items-center justify-between py-5 border-b border-foreground/10 cursor-pointer"
              >
                <div>
                  <span className="text-base lg:text-lg text-foreground group-hover:text-foreground/50 transition-colors duration-500">
                    {partner.name}
                  </span>
                  <p className="text-foreground/30 text-xs uppercase tracking-[0.3em] mt-1">
                    {partner.role}
                  </p>
                </div>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ArrowUpRight className="w-4 h-4 text-foreground/50" />
                </motion.div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
