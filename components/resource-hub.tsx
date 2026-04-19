"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useState, useRef } from "react"
import { Search, MapPin, Clock, ArrowUpRight, Phone } from "lucide-react"

const categories = [
  "All",
  "Food",
  "Youth",
  "Housing",
  "Community",
  "Employment",
  "Transit",
  "Mental Health",
  "Healthcare",
  "Legal Aid",
  "Senior Services",
  "Veterans",
  "Disability",
  "Child & Family",
  "Digital Access",
]

const resources = [
  {
    title: "Atlanta Community Food Bank",
    category: "Food",
    distance: "2.4 mi",
    description:
      "Fresh groceries, pantry access, and weekly meal distribution for families and individuals.",
    tags: ["Food", "Family", "Immediate Help"],
    location: "South Atlanta",
    hours: "Mon-Sat 9am-6pm",
    phone: "404-892-9822",
    website: "https://acfb.org",
    num: "01",
  },
  {
    title: "Boys & Girls Clubs of Metro Atlanta",
    category: "Youth",
    distance: "4.1 mi",
    description:
      "After-school support, tutoring, mentorship, and safe spaces for young people to grow.",
    tags: ["Youth", "Education", "Mentorship"],
    location: "West End",
    hours: "Weekdays 2pm-8pm",
    phone: "404-527-7100",
    website: "https://bgcma.org",
    num: "02",
  },
  {
    title: "Atlanta Housing Resource Center",
    category: "Housing",
    distance: "1.8 mi",
    description:
      "Rental guidance, emergency housing referrals, eviction prevention, and benefits navigation.",
    tags: ["Housing", "Referral", "Support"],
    location: "Downtown",
    hours: "Mon-Fri 8:30am-5pm",
    phone: "404-330-6000",
    website: "https://atlantaga.gov",
    num: "03",
  },
  {
    title: "We Love Buford Highway",
    category: "Community",
    distance: "6.0 mi",
    description:
      "Mutual aid, multilingual outreach, and neighborhood support for immigrant families.",
    tags: ["Multilingual", "Mutual Aid", "Family"],
    location: "Buford Highway",
    hours: "Community-based",
    phone: "404-500-6031",
    website: "https://welovebuhi.org",
    num: "04",
  },
  {
    title: "Atlanta Mission Career Pathways",
    category: "Employment",
    distance: "3.2 mi",
    description:
      "Job readiness, resume help, interview prep, and workforce connections for adults.",
    tags: ["Jobs", "Training", "Adults"],
    location: "Old Fourth Ward",
    hours: "Tue-Fri 10am-4pm",
    phone: "404-588-4000",
    website: "https://atlantamission.org",
    num: "05",
  },
  {
    title: "MARTA Access & Transit Help",
    category: "Transit",
    distance: "2.9 mi",
    description:
      "Transit assistance, route planning, reduced fare guidance, and accessibility support.",
    tags: ["Transit", "Accessibility", "Maps"],
    location: "Midtown",
    hours: "Mon-Sat 7am-7pm",
    phone: "404-848-5000",
    website: "https://itsmarta.com",
    num: "06",
  },
  {
    title: "Trees Atlanta Volunteer Hub",
    category: "Community",
    distance: "5.4 mi",
    description:
      "Volunteer tree plantings, environmental education, and neighborhood greening events.",
    tags: ["Environment", "Volunteers", "Education"],
    location: "Inman Park",
    hours: "Varies by event",
    phone: "404-522-4062",
    website: "https://treesatlanta.org",
    num: "07",
  },
  {
    title: "Georgia Crisis & Access Line (GCAL)",
    category: "Mental Health",
    distance: "Statewide",
    description:
      "24/7 crisis intervention for mental health, substance use, and developmental disabilities.",
    tags: ["Crisis", "24/7", "Free"],
    location: "Statewide / Phone",
    hours: "24/7",
    phone: "1-800-715-4225",
    website: "https://mygcal.com",
    num: "08",
  },
  {
    title: "988 Suicide & Crisis Lifeline",
    category: "Mental Health",
    distance: "Nationwide",
    description:
      "Free, confidential support for people in distress. Call or text 988 to reach a trained crisis counselor.",
    tags: ["Crisis", "Hotline", "Free"],
    location: "Nationwide / Phone",
    hours: "24/7",
    phone: "988",
    website: "https://988lifeline.org",
    num: "09",
  },
  {
    title: "Fulton County Behavioral Health Crisis Center",
    category: "Mental Health",
    distance: "3.7 mi",
    description:
      "Walk-in psychiatric crisis assessment and intervention, open around the clock.",
    tags: ["Walk-in", "Crisis", "Adults"],
    location: "Downtown Atlanta",
    hours: "24/7 Walk-in",
    phone: "404-616-4784",
    website: "https://fultoncountyga.gov",
    num: "10",
  },
  {
    title: "NAMI Georgia — Northside Atlanta",
    category: "Mental Health",
    distance: "8.2 mi",
    description:
      "Free peer-led support groups, family education, and mental health advocacy.",
    tags: ["Support Groups", "Education", "Free"],
    location: "Northside Atlanta",
    hours: "Varies by program",
    phone: "770-408-0625",
    website: "https://naminorthsideatlanta.org",
    num: "11",
  },
  {
    title: "The Urban Clinic of Atlanta",
    category: "Healthcare",
    distance: "4.5 mi",
    description:
      "Free primary healthcare for uninsured adults in Fulton and Clayton counties.",
    tags: ["Free", "Adults", "Uninsured"],
    location: "Southwest Atlanta",
    hours: "Mon-Thu 8:30am-4:30pm",
    phone: "404-691-5800",
    website: "https://urbanclinic.org",
    num: "12",
  },
  {
    title: "Good Samaritan Health Center",
    category: "Healthcare",
    distance: "5.0 mi",
    description:
      "Sliding-scale medical, dental, and behavioral health services for uninsured residents.",
    tags: ["Sliding Scale", "Dental", "Mental Health"],
    location: "Vine City",
    hours: "Mon-Fri 8am-5pm",
    phone: "404-523-6571",
    website: "https://goodsamatlanta.org",
    num: "13",
  },
  {
    title: "Clarkston Community Health Center",
    category: "Healthcare",
    distance: "12.1 mi",
    description:
      "Primary care for underserved and immigrant populations in DeKalb County.",
    tags: ["Primary Care", "Multilingual", "Low-cost"],
    location: "Clarkston",
    hours: "Mon-Fri 9am-5pm",
    phone: "404-296-7574",
    website: "https://cchc-health.org",
    num: "14",
  },
  {
    title: "Atlanta Legal Aid Society",
    category: "Legal Aid",
    distance: "1.2 mi",
    description:
      "Free civil legal services covering eviction defense, family law, and consumer rights.",
    tags: ["Free", "Eviction", "Family Law"],
    location: "Downtown",
    hours: "Mon-Fri 9am-5pm",
    phone: "404-524-5811",
    website: "https://atlantalegalaid.org",
    num: "15",
  },
  {
    title: "Atlanta Volunteer Lawyers Foundation",
    category: "Legal Aid",
    distance: "2.8 mi",
    description:
      "Pro bono legal help for domestic violence survivors and landlord-tenant disputes.",
    tags: ["Pro Bono", "Domestic Violence", "Housing"],
    location: "Sweet Auburn",
    hours: "Mon-Fri 8:30am-5pm",
    phone: "404-521-0790",
    website: "https://avlf.org",
    num: "16",
  },
  {
    title: "Georgia Legal Services Program",
    category: "Legal Aid",
    distance: "Regional",
    description:
      "Statewide civil legal assistance for low-income Georgians including benefits claims.",
    tags: ["Civil Law", "Immigration", "Benefits"],
    location: "Statewide",
    hours: "Mon-Fri 9am-5pm",
    phone: "404-206-5175",
    website: "https://glsp.org",
    num: "17",
  },
  {
    title: "ARC — Aging Services",
    category: "Senior Services",
    distance: "3.4 mi",
    description:
      "Connects seniors 60+ with in-home care, meals, and benefits counseling.",
    tags: ["60+", "Home Care", "Meals"],
    location: "Metro Atlanta",
    hours: "Mon-Fri 8am-5pm",
    phone: "404-463-3100",
    website: "https://aging.dhr.georgia.gov",
    num: "18",
  },
  {
    title: "Senior Connections",
    category: "Senior Services",
    distance: "2.9 mi",
    description:
      "Senior centers offering meals, social programs, and transportation for residents 60+.",
    tags: ["Meals", "Social", "Transportation"],
    location: "Multiple Locations",
    hours: "Mon-Fri 9am-3pm",
    phone: "404-613-6000",
    website: "https://fultoncountyga.gov",
    num: "19",
  },
  {
    title: "AARP Georgia",
    category: "Senior Services",
    distance: "4.1 mi",
    description:
      "Free tax preparation, fraud protection, and Medicare counseling for adults 50+.",
    tags: ["Free Tax Help", "Medicare", "50+"],
    location: "Midtown",
    hours: "Mon-Fri 9am-4pm",
    phone: "1-866-542-8165",
    website: "https://aarp.org/georgia",
    num: "20",
  },
  {
    title: "Atlanta VA Medical Center",
    category: "Veterans",
    distance: "5.5 mi",
    description:
      "Healthcare, mental health, and benefits support for U.S. veterans and their families.",
    tags: ["Healthcare", "Benefits", "Mental Health"],
    location: "Decatur",
    hours: "Mon-Fri 8am-4:30pm",
    phone: "404-321-6111",
    website: "https://atlanta.va.gov",
    num: "21",
  },
  {
    title: "Atlanta Veterans Resource Center",
    category: "Veterans",
    distance: "7.2 mi",
    description:
      "Employment, housing, and peer-support services for veterans in metro Atlanta.",
    tags: ["Employment", "Housing", "Peer Support"],
    location: "Doraville",
    hours: "Tue-Sat 10am-5pm",
    phone: "770-454-0966",
    website: "https://atlantaveterans.org",
    num: "22",
  },
  {
    title: "Center for the Visually Impaired",
    category: "Disability",
    distance: "3.8 mi",
    description:
      "Rehabilitation, mobility training, and support for those with vision loss.",
    tags: ["Vision", "Rehab", "Assistive Tech"],
    location: "Buckhead",
    hours: "Mon-Fri 8:30am-5pm",
    phone: "404-875-9011",
    website: "https://cviga.org",
    num: "23",
  },
  {
    title: "AMAC — Children's Mental Health",
    category: "Disability",
    distance: "6.4 mi",
    description:
      "Disability services and transition planning for individuals with intellectual disabilities.",
    tags: ["IDD", "Employment", "Transition"],
    location: "Decatur",
    hours: "Mon-Fri 9am-5pm",
    phone: "404-687-8890",
    website: "https://amacga.org",
    num: "24",
  },
  {
    title: "Covenant House Georgia",
    category: "Child & Family",
    distance: "2.1 mi",
    description:
      "Shelter and holistic services for youth ages 18-24 experiencing homelessness.",
    tags: ["Youth", "Shelter", "Ages 18-24"],
    location: "Old Fourth Ward",
    hours: "24/7",
    phone: "404-589-2315",
    website: "https://covenanthousega.org",
    num: "25",
  },
  {
    title: "CHRIS 180",
    category: "Child & Family",
    distance: "4.9 mi",
    description:
      "Trauma-informed therapy and foster care support for children and families.",
    tags: ["Therapy", "Foster Care", "Trauma"],
    location: "Hapeville",
    hours: "Mon-Fri 9am-5pm",
    phone: "404-370-0c880",
    website: "https://chris180.org",
    num: "26",
  },
  {
    title: "Ser Familia",
    category: "Child & Family",
    distance: "9.3 mi",
    description:
      "Bilingual counseling and parenting support for Latino and underserved communities.",
    tags: ["Bilingual", "Counseling", "Family"],
    location: "Gwinnett",
    hours: "Mon-Fri 9am-6pm",
    phone: "770-458-6366",
    website: "https://serfamilia.org",
    num: "27",
  },
  {
    title: "Atlanta Connects",
    category: "Digital Access",
    distance: "City-wide",
    description:
      "Free Wi-Fi access points and digital literacy classes in Atlanta.",
    tags: ["Wi-Fi", "Digital Literacy", "Devices"],
    location: "Multiple Locations",
    hours: "Varies by site",
    phone: "404-330-6000",
    website: "https://atlantaga.gov",
    num: "28",
  },
  {
    title: "Compudopt Atlanta",
    category: "Digital Access",
    distance: "5.7 mi",
    description:
      "Refurbished computers and digital training for low-income students.",
    tags: ["Free Devices", "Youth", "Training"],
    location: "Southwest Atlanta",
    hours: "Mon-Fri 9am-5pm",
    phone: "770-850-0400",
    website: "https://compudopt.org",
    num: "29",
  },
]

export function ResourceHub() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const headerY = useTransform(scrollYProgress, [0, 0.2], [80, 0])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])

  const filteredResources = resources.filter((resource) => {
    const matchesCategory =
      activeCategory === "All" || resource.category === activeCategory
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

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
            Directory
          </span>
          <span className="w-16 h-px bg-foreground/20" />
          <span className="text-foreground/40 text-xs">
            ({String(filteredResources.length).padStart(2, "0")})
          </span>
        </div>
        <h2 className="text-[clamp(2.5rem,7vw,6rem)] font-light leading-[1] tracking-[-0.03em] max-w-5xl">
          Find local support in seconds.
        </h2>
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20"
      >
        {/* Search Bar */}
        <div className="relative mb-12">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/30" />
          <input
            type="text"
            placeholder="Search by name, neighborhood, or service..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b border-foreground/10 py-5 pl-10 pr-4 text-xl lg:text-2xl font-light text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-foreground/30 transition-colors"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-xs uppercase tracking-[0.2em] border transition-all duration-500 ${
                activeCategory === category
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/10 text-foreground/50 hover:text-foreground hover:border-foreground/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Resources List */}
      <div className="border-t border-foreground/10">
        {filteredResources.map((resource, index) => (
          <motion.article
            key={resource.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group border-b border-foreground/10 cursor-pointer"
            data-cursor="explore"
          >
            <div className="py-10 lg:py-14">
              <div className="grid grid-cols-12 gap-4 lg:gap-8 items-start">
                {/* Number */}
                <motion.span
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0.3,
                  }}
                  transition={{ duration: 0.3 }}
                  className="col-span-2 lg:col-span-1 text-foreground/30 text-sm font-light"
                >
                  {resource.num}
                </motion.span>

                {/* Title & Description */}
                <div className="col-span-10 lg:col-span-5">
                  <motion.h3
                    animate={{
                      x: hoveredIndex === index ? 20 : 0,
                    }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    className="text-2xl lg:text-3xl font-light tracking-[-0.02em] mb-3 text-foreground"
                  >
                    {resource.title}
                  </motion.h3>
                  <p className="text-foreground/40 text-sm lg:text-base leading-relaxed">
                    {resource.description}
                  </p>
                </div>

                {/* Meta */}
                <div className="col-span-12 lg:col-span-4 flex flex-wrap gap-6 mt-4 lg:mt-0">
                  <div className="flex items-center gap-2 text-foreground/40">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-[0.2em]">
                      {resource.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground/40">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-[0.2em]">
                      {resource.hours}
                    </span>
                  </div>
                  {/* @ts-ignore */}
                  {resource.phone && (
                    <a
                      href={`tel:${// @ts-ignore
                      resource.phone}`}
                      className="flex items-center gap-2 text-foreground/40 hover:text-foreground transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Phone className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-[0.2em]">{// @ts-ignore
                      resource.phone}</span>
                    </a>
                  )}
                  <span className="text-foreground/30 text-xs uppercase tracking-[0.2em]">
                    {resource.distance}
                  </span>
                </div>

                {/* Arrow */}
                <motion.div
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    x: hoveredIndex === index ? 0 : -10,
                  }}
                  transition={{ duration: 0.3 }}
                  className="col-span-12 lg:col-span-2 flex justify-end"
                >
                  <ArrowUpRight className="w-6 h-6 text-foreground" />
                </motion.div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
