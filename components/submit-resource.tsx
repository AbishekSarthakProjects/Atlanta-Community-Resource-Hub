"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

const categories = [
  "Food Support",
  "Youth Programs",
  "Housing Help",
  "Community Care",
  "Employment",
  "Transportation",
  "Health Services",
  "Education",
]

export function SubmitResource() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const headerY = useTransform(scrollYProgress, [0, 0.3], [80, 0])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  return (
    <section
      ref={containerRef}
      className="py-40 lg:py-56 px-6 md:px-12 lg:px-16 bg-background"
    >
      {/* Section Header */}
      <motion.div
        style={{ y: headerY, opacity: headerOpacity }}
        className="mb-20 lg:mb-32"
      >
        <div className="flex items-center gap-6 mb-8">
          <span className="text-foreground/40 text-xs uppercase tracking-[0.4em]">
            Contribute
          </span>
          <span className="w-16 h-px bg-foreground/20" />
        </div>
        <h2 className="text-[clamp(2.5rem,7vw,6rem)] font-light leading-[1] tracking-[-0.03em] max-w-5xl">
          Help Atlanta grow the hub.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-4"
        >
          <p className="text-foreground/50 text-xl lg:text-2xl leading-relaxed mb-8">
            Residents can recommend organizations, programs, volunteer
            opportunities, or neighborhood services.
          </p>
          <p className="text-foreground/30 text-base leading-relaxed">
            New submissions help the directory stay current and useful. Accepted
            suggestions include nonprofits, youth programs, health services,
            housing support, transportation help, and community events.
          </p>
        </motion.div>

        {/* Right Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 lg:col-start-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 mb-12">
            <div>
              <label className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4 block">
                Organization name
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-foreground/10 py-4 text-lg font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/30 transition-colors"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4 block">
                Your name
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-foreground/10 py-4 text-lg font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/30 transition-colors"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4 block">
                Category
              </label>
              <select className="w-full bg-transparent border-b border-foreground/10 py-4 text-lg font-light text-foreground focus:outline-none focus:border-foreground/30 transition-colors appearance-none cursor-pointer">
                <option value="" className="bg-background">
                  Select category
                </option>
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-background">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4 block">
                Neighborhood
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-foreground/10 py-4 text-lg font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/30 transition-colors"
                placeholder="Enter location"
              />
            </div>
          </div>

          <div className="mb-16">
            <label className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-4 block">
              Description
            </label>
            <textarea
              rows={4}
              className="w-full bg-transparent border-b border-foreground/10 py-4 text-lg font-light text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-foreground/30 transition-colors resize-none"
              placeholder="Tell us what the resource offers, who it helps, and how residents can access it."
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="group inline-flex items-center gap-4 bg-foreground text-background px-10 py-5 text-xs uppercase tracking-[0.3em] hover:bg-foreground/90 transition-colors"
          >
            Send suggestion
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
