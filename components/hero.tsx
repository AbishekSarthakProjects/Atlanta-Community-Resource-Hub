"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Gentler parallax values
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75
    }
  }, [])

  const titleVariants = {
    hidden: { y: "110%" },
    visible: (i: number) => ({
      y: 0,
      transition: {
        duration: 1.2,
        delay: 0.6 + i * 0.12,
        ease: [0.76, 0, 0.24, 1] as const,
      },
    }),
  }

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Video Background */}
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?w=1920&q=80"
          >
            <source
              src="/Atlanta_skyline_timelapse_.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
        </motion.div>

        {/* Content */}
        <motion.div
          style={{ opacity }}
          className="relative z-10 h-full flex flex-col justify-between px-6 md:px-12 lg:px-16 py-20 lg:py-28"
        >
          {/* Top Section */}
          <div className="flex justify-between items-start pt-16">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-foreground/50 text-xs uppercase tracking-[0.4em] hidden lg:block"
            >
              Est. 2024
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-foreground/50 text-xs uppercase tracking-[0.4em] max-w-[220px] text-right leading-relaxed"
            >
              Connecting Atlanta residents with trusted local support
            </motion.p>
          </div>

          {/* Main Title */}
          <motion.div style={{ y: textY }} className="flex-1 flex items-center">
            <div className="w-full">
              {["Atlanta", "Resource", "Hub"].map((word, i) => (
                <div key={word} className="overflow-hidden">
                  <motion.h1
                    custom={i}
                    variants={titleVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-[clamp(3.5rem,14vw,14rem)] font-light leading-[0.88] tracking-[-0.04em] text-foreground"
                  >
                    {word}
                  </motion.h1>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bottom Section */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5, ease: [0.76, 0, 0.24, 1] as const }}
              className="flex gap-12 lg:gap-20"
            >
              <div>
                <span className="text-[clamp(2rem,4vw,4rem)] font-light text-foreground tracking-tighter">
                  120+
                </span>
                <p className="text-foreground/40 text-[10px] mt-1 uppercase tracking-[0.4em]">
                  Local Resources
                </p>
              </div>
              <div>
                <span className="text-[clamp(2rem,4vw,4rem)] font-light text-foreground tracking-tighter">
                  24/7
                </span>
                <p className="text-foreground/40 text-[10px] mt-1 uppercase tracking-[0.4em]">
                  Always Available
                </p>
              </div>
              <div className="hidden lg:block">
                <span className="text-[clamp(2rem,4vw,4rem)] font-light text-foreground tracking-tighter">
                  4
                </span>
                <p className="text-foreground/40 text-[10px] mt-1 uppercase tracking-[0.4em]">
                  Neighborhoods
                </p>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.8 }}
              className="flex items-center gap-6"
            >
              <span className="text-foreground/40 text-[10px] uppercase tracking-[0.4em]">
                Scroll to explore
              </span>
              <div className="relative w-px h-16 bg-foreground/20 overflow-hidden">
                <motion.div
                  animate={{ y: ["-100%", "100%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-foreground to-transparent"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
