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
        {/* Map Visual (Replaced with working Google Map) */}
        <div className="lg:col-span-7 relative aspect-[4/3] overflow-hidden rounded-2xl border border-foreground/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106126.31295240209!2d-84.47793835!3d33.7676338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5045d6993098d%3A0x66fede2f990b630b!2sAtlanta%2C%20GA!5e0!3m2!1sen!2sus!4v1713547000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Map of Atlanta, Georgia"
          ></iframe>
          
          <div className="absolute bottom-6 left-6 pointer-events-none">
            <p className="text-foreground text-[10px] uppercase tracking-[0.4em] mb-2 bg-card/80 backdrop-blur-sm px-3 py-1 rounded-full inline-block">
              Interactive Map
            </p>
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
