"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import Link from "next/link"

const menuItems = [
  { label: "Featured", href: "#featured", num: "01" },
  { label: "Directory", href: "#resources", num: "02" },
  { label: "Events", href: "#events", num: "03" },
  { label: "Partners", href: "#partners", num: "04" },
  { label: "Contact", href: "#contact", num: "05" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 100)
  })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 2.5, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-16 py-6 transition-colors duration-500 ${
          isScrolled && !isOpen ? "bg-background/80 backdrop-blur-md" : ""
        }`}
      >
        <nav className="flex items-center justify-between">
          <Link
            href="/"
            className={`text-sm uppercase tracking-[0.3em] font-medium transition-colors duration-300 ${
              isOpen ? "text-foreground" : "text-foreground mix-blend-difference"
            }`}
          >
            ATL Hub
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`relative text-xs uppercase tracking-[0.4em] transition-colors duration-300 group ${
              isOpen ? "text-foreground" : "text-foreground mix-blend-difference"
            }`}
          >
            <span className="relative">
              <span
                className={`inline-block transition-transform duration-500 ${
                  isOpen ? "translate-y-full opacity-0" : ""
                }`}
              >
                Menu
              </span>
              <span
                className={`absolute left-0 top-0 transition-transform duration-500 ${
                  isOpen ? "" : "-translate-y-full opacity-0"
                }`}
              >
                Close
              </span>
            </span>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-background"
          >
            <div className="h-full flex flex-col justify-between px-6 md:px-12 lg:px-16 pt-32 pb-12">
              {/* Menu Items */}
              <nav className="flex-1 flex flex-col justify-center">
                {menuItems.map((item, i) => (
                  <div key={item.label} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{
                        duration: 0.8,
                        ease: [0.76, 0, 0.24, 1],
                        delay: 0.1 + i * 0.05,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-baseline gap-6 py-4 lg:py-6"
                      >
                        <span className="text-foreground/30 text-xs tracking-[0.3em]">
                          {item.num}
                        </span>
                        <span className="text-[clamp(3rem,10vw,8rem)] font-light leading-[1.1] tracking-[-0.03em] text-foreground group-hover:text-foreground/50 transition-colors duration-500">
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </nav>

              {/* Footer Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8"
              >
                <div>
                  <p className="text-foreground/30 text-[10px] uppercase tracking-[0.4em] mb-2">
                    Location
                  </p>
                  <p className="text-foreground text-base">Atlanta, Georgia</p>
                </div>
                <div className="flex gap-8">
                  {["Instagram", "Twitter", "Facebook"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="text-foreground/50 text-xs uppercase tracking-[0.3em] hover:text-foreground transition-colors"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
