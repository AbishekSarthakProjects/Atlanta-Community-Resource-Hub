"use client"

import { useState } from "react"
import { SmoothScroll } from "@/components/smooth-scroll"
import { IntroLoader } from "@/components/intro-loader"
import { CustomCursor } from "@/components/custom-cursor"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedResources } from "@/components/featured-resources"
import { CommunityReel } from "@/components/community-reel"
import { ResourceHub } from "@/components/resource-hub"
import { SubmitResource } from "@/components/submit-resource"
import { SpreadWord } from "@/components/spread-word"
import { ExtraExperience } from "@/components/extra-experience"
import { Footer } from "@/components/footer"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="relative">
      {isLoading && <IntroLoader onComplete={() => setIsLoading(false)} />}
      <CustomCursor />
      <SmoothScroll>
        <main className="bg-background">
          <Header />
          <Hero />
          <section id="featured">
            <FeaturedResources />
          </section>
          <section id="events">
            <CommunityReel />
          </section>
          <section id="resources">
            <ResourceHub />
          </section>
          <section id="submit">
            <SubmitResource />
          </section>
          <section id="partners">
            <SpreadWord />
          </section>
          <section id="map">
            <ExtraExperience />
          </section>
          <Footer />
        </main>
      </SmoothScroll>
    </div>
  )
}
