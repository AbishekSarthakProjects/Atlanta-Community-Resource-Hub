"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Play, X } from "lucide-react"

export function CommunityReel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Gentler transforms
  const textX1 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"])
  const textX2 = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.85])
  const borderRadius = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [48, 0, 0, 48])
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.3, 1, 1, 0.3])

  return (
    <>
      <section ref={containerRef} className="relative min-h-[300vh] bg-background">
        {/* Sticky Container */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden py-8">
          {/* Video Container */}
          <motion.div
            style={{ scale, borderRadius, opacity }}
            className="relative w-[92vw] h-[85vh] overflow-hidden"
            data-cursor="play"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2069"
            >
              <source
                src="/community-help-atl.mp4"
                type="video/mp4"
              />
            </video>

            {/* Video Overlay */}
            <div className="absolute inset-0 bg-black/30" />

            {/* Play Button */}
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-sm bg-white/10 group-hover:bg-white/20 transition-colors duration-500"
              >
                <div className="flex flex-col items-center gap-2">
                  <Play className="w-7 h-7 lg:w-9 lg:h-9 text-white fill-white ml-1" />
                  <span className="text-white text-[10px] uppercase tracking-[0.3em]">
                    Play Reel
                  </span>
                </div>
              </motion.div>
            </button>

            {/* Center Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-white/50 text-xs uppercase tracking-[0.4em] absolute top-8 left-8"
              >
                Community Events
              </motion.p>
            </div>
          </motion.div>

          {/* Marquee Text - Top */}
          <div className="absolute top-8 lg:top-16 left-0 w-full overflow-hidden pointer-events-none">
            <motion.div style={{ x: textX1 }} className="flex whitespace-nowrap">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="text-[clamp(3rem,10vw,10rem)] font-light text-foreground/[0.03] mx-8 tracking-[-0.03em]"
                >
                  Community in Motion
                </span>
              ))}
            </motion.div>
          </div>

          {/* Marquee Text - Bottom */}
          <div className="absolute bottom-8 lg:bottom-16 left-0 w-full overflow-hidden pointer-events-none">
            <motion.div style={{ x: textX2 }} className="flex whitespace-nowrap">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="text-[clamp(3rem,10vw,10rem)] font-light text-foreground/[0.03] mx-8 tracking-[-0.03em]"
                >
                  Atlanta Together
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fullscreen Video Modal */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
        >
          <button
            onClick={() => setIsPlaying(false)}
            className="absolute top-8 right-8 z-10 w-14 h-14 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <video
            autoPlay
            controls
            playsInline
            className="w-full h-full object-contain"
          >
            <source
              src="/community-help-atl.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>
      )}
    </>
  )
}
