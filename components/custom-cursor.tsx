"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useState } from "react"

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isHoveringLink, setIsHoveringLink] = useState(false)
  const [cursorText, setCursorText] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  const springConfig = { damping: 25, stiffness: 400 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    setIsMounted(true)
    
    // Check if device has fine pointer (mouse)
    const hasMouse = window.matchMedia("(pointer: fine)").matches
    if (!hasMouse) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      if (target.closest('[data-cursor="view"]')) {
        setIsHovering(true)
        setCursorText("View")
      } else if (target.closest('[data-cursor="explore"]')) {
        setIsHovering(true)
        setCursorText("Explore")
      } else if (target.closest('[data-cursor="play"]')) {
        setIsHovering(true)
        setCursorText("Play")
      } else if (target.closest('a, button, [role="button"]')) {
        setIsHoveringLink(true)
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('[data-cursor]') || target.closest('a, button, [role="button"]')) {
        setIsHovering(false)
        setIsHoveringLink(false)
        setCursorText("")
      }
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    window.addEventListener("mousemove", moveCursor)
    window.addEventListener("mouseover", handleMouseOver)
    window.addEventListener("mouseout", handleMouseOut)
    document.body.addEventListener("mouseleave", handleMouseLeave)
    document.body.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      window.removeEventListener("mouseover", handleMouseOver)
      window.removeEventListener("mouseout", handleMouseOut)
      document.body.removeEventListener("mouseleave", handleMouseLeave)
      document.body.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  // Don't render on server or mobile
  if (!isMounted) return null

  return (
    <div className="hidden lg:block">
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 99999,
        }}
        animate={{
          scale: isHovering ? 0 : isHoveringLink ? 0.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />
      
      {/* Expanded cursor with text */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 99998,
        }}
        animate={{
          width: isHovering ? 120 : 0,
          height: isHovering ? 120 : 0,
          opacity: isHovering ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div 
          className="w-full h-full rounded-full bg-white flex items-center justify-center"
          animate={{ scale: isHovering ? 1 : 0.8 }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="text-black text-sm font-medium uppercase tracking-wider">
            {cursorText}
          </span>
        </motion.div>
      </motion.div>

      {/* Cursor ring follower */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-white/20 rounded-full pointer-events-none"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 99997,
        }}
        animate={{
          scale: isHoveringLink ? 1.8 : isHovering ? 0 : 1,
          opacity: isVisible && !isHovering ? 0.6 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
    </div>
  )
}
