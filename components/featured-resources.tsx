"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

const featuredResources = [
  {
    title: "Atlanta Community Food Bank",
    subtitle: "Food Support",
    description:
      "Fresh groceries, pantry access, and weekly meal distribution for families and individuals in need across the greater Atlanta metro area.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070",
    location: "South Atlanta",
    year: "Since 1979",
  },
  {
    title: "Boys & Girls Clubs of Metro Atlanta",
    subtitle: "Youth Programs",
    description:
      "After-school support, tutoring, mentorship, and safe spaces for young people to grow, learn, and thrive in their communities.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2032",
    location: "West End",
    year: "Since 1947",
  },
  {
    title: "Atlanta Housing Resource Center",
    subtitle: "Housing Help",
    description:
      "Rental guidance, emergency housing referrals, eviction prevention, and comprehensive benefits navigation services for residents.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973",
    location: "Downtown",
    year: "Since 2001",
  },
  {
    title: "We Love Buford Highway",
    subtitle: "Community Care",
    description:
      "Mutual aid, multilingual outreach, and neighborhood support programs designed specifically for immigrant families and diverse communities.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2074",
    location: "Buford Highway",
    year: "Since 2018",
  },
  {
    title: "Atlanta Legal Aid Society",
    subtitle: "Legal Support",
    description:
      "Free civil legal services for low-income Atlantans, covering eviction defense, family law, consumer rights, and access to healthcare.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070",
    location: "Downtown Atlanta",
    year: "Since 1924",
  },
  {
    title: "Georgia Crisis & Access Line",
    subtitle: "Mental Health Crisis",
    description:
      "Georgia's 24/7 mental health lifeline connects residents to crisis counselors, mobile crisis teams, and local behavioral health services.",
    image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=2070",
    location: "Statewide",
    year: "Since 2006",
  },
  {
    title: "Covenant House Georgia",
    subtitle: "Youth Shelter",
    description:
      "Emergency shelter and transitional housing for young adults 18-24 facing homelessness, with holistic pathways to stability.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070",
    location: "Old Fourth Ward",
    year: "Since 1981",
  },
]

function ResourceCard({
  resource,
  index,
}: {
  resource: (typeof featuredResources)[0]
  index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })

  // Much gentler parallax - just slight movement
  const imageY = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -30])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0])

  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="view"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-32 lg:mb-48"
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden aspect-[4/5] lg:aspect-[3/4] lg:col-span-7 ${
          isEven ? "lg:col-start-1" : "lg:col-start-6"
        }`}
      >
        <motion.div
          style={{ y: imageY }}
          className="absolute inset-0"
        >
          <motion.img
            src={resource.image}
            alt={resource.title}
            className="w-full h-[110%] object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
        </motion.div>
        {/* Overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-black/30"
          animate={{ opacity: isHovered ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className={`lg:col-span-5 flex flex-col justify-center ${
          isEven ? "lg:col-start-9 lg:pl-4" : "lg:col-start-1 lg:row-start-1 lg:pr-4"
        }`}
      >
        <div className="flex items-center gap-4 mb-6">
          <span className="text-foreground/40 text-xs uppercase tracking-[0.4em]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="w-12 h-px bg-foreground/20" />
          <span className="text-foreground/40 text-xs uppercase tracking-[0.4em]">
            {resource.subtitle}
          </span>
        </div>

        <motion.h3
          className="text-[clamp(1.75rem,4vw,3rem)] font-light leading-[1.1] tracking-[-0.02em] mb-6"
          animate={{ x: isHovered ? 10 : 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          {resource.title}
        </motion.h3>

        <p className="text-foreground/50 text-base leading-relaxed mb-8 max-w-md">
          {resource.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-foreground/40 text-xs uppercase tracking-[0.3em]">
              {resource.location}
            </span>
            <span className="text-foreground/40 text-xs uppercase tracking-[0.3em]">
              {resource.year}
            </span>
          </div>
          <motion.div
            animate={{ x: isHovered ? 5 : 0, y: isHovered ? -5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight className="w-5 h-5 text-foreground/50" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function FeaturedResources() {
  const headerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start end", "end start"],
  })

  const headerY = useTransform(scrollYProgress, [0, 0.5], [80, 0])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1])

  return (
    <section className="py-32 lg:py-48 px-6 md:px-12 lg:px-16">
      {/* Section Header */}
      <motion.div
        ref={headerRef}
        style={{ y: headerY, opacity: headerOpacity }}
        className="mb-24 lg:mb-36"
      >
        <div className="flex items-center gap-6 mb-8">
          <span className="text-foreground/40 text-xs uppercase tracking-[0.4em]">
            Featured
          </span>
          <span className="w-16 h-px bg-foreground/20" />
          <span className="text-foreground/40 text-xs">
            ({String(featuredResources.length).padStart(2, "0")})
          </span>
        </div>

        <h2 className="text-[clamp(2rem,6vw,5rem)] font-light leading-[1.05] tracking-[-0.03em] max-w-4xl">
          Trusted organizations we proudly highlight across Atlanta.
        </h2>
      </motion.div>

      {/* Resources */}
      {featuredResources.map((resource, index) => (
        <ResourceCard key={resource.title} resource={resource} index={index} />
      ))}
    </section>
  )
}
