"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

const neighborhoods = [
  {
    name: "Downtown + Midtown",
    description: "Civic services, job centers, transit hubs",
    resources: "32",
  },
  {
    name: "South Atlanta",
    description: "Food banks, family support, community centers",
    resources: "28",
  },
  {
    name: "West End",
    description: "Youth programs, education, mentorship",
    resources: "24",
  },
  {
    name: "Eastside",
    description: "Volunteer opportunities, environmental initiatives",
    resources: "36",
  },
]

export function ExtraExperience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Much gentler parallax values
  const mapY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const headerY = useTransform(scrollYProgress, [0, 0.3], [60, 0])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  return (
    <section
      ref={containerRef}
      className="py-32 lg:py-48 px-6 md:px-12 lg:px-16 bg-card overflow-hidden"
    >
      {/* Section Header */}
      <motion.div
        style={{ y: headerY, opacity: headerOpacity }}
        className="mb-16 lg:mb-24"
      >
        <div className="flex items-center gap-6 mb-8">
          <span className="text-foreground/40 text-xs uppercase tracking-[0.4em]">
            Explore
          </span>
          <span className="w-16 h-px bg-foreground/20" />
        </div>
        <h2 className="text-[clamp(2rem,6vw,5rem)] font-light leading-[1.05] tracking-[-0.03em] max-w-4xl">
          Discover by neighborhood.
        </h2>
      </motion.div>

      {/* Map Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Map Visual */}
        <div className="lg:col-span-7 relative aspect-[4/3] overflow-hidden">
          <motion.div
            style={{ y: mapY }}
            className="absolute inset-0"
          >
            <img
              src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=2031"
              alt="Atlanta Aerial View"
              className="w-full h-[115%] object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-card/50 to-transparent" />

          {/* Map Markers */}
          <div className="absolute inset-0 pointer-events-none">
            {[
              { top: "25%", left: "35%" },
              { top: "45%", left: "55%" },
              { top: "60%", left: "30%" },
              { top: "35%", left: "70%" },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{ top: pos.top, left: pos.left }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
                  className="w-3 h-3 bg-foreground rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
                  className="absolute inset-0 bg-foreground rounded-full"
                />
              </motion.div>
            ))}
          </div>

          {/* Overlay Text */}
          <div className="absolute bottom-6 left-6">
            <p className="text-foreground text-[10px] uppercase tracking-[0.4em] mb-2">
              Interactive Map
            </p>
            <p className="text-foreground/50 text-sm">Coming Soon</p>
          </div>
        </div>

        {/* Neighborhood List */}
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-foreground/40 text-xs uppercase tracking-[0.4em] mb-8">
            Neighborhoods
          </p>

          <div className="border-t border-foreground/10">
            {neighborhoods.map((neighborhood, index) => (
              <motion.a
                key={neighborhood.name}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex items-start justify-between py-6 border-b border-foreground/10 cursor-pointer"
                data-cursor="explore"
              >
                <div>
                  <h4 className="text-lg font-light mb-1 text-foreground group-hover:text-foreground/50 transition-colors duration-500">
                    {neighborhood.name}
                  </h4>
                  <p className="text-foreground/30 text-sm">
                    {neighborhood.description}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-foreground/30 text-xs uppercase tracking-[0.3em]">
                    {neighborhood.resources}
                  </span>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ArrowUpRight className="w-4 h-4 text-foreground/50" />
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
