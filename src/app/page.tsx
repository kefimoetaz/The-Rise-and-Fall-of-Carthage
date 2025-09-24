'use client'

import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import IntroSection from '@/components/IntroSection'
import FoundingSection from '@/components/FoundingSection'
import GoldenAgeSection from '@/components/GoldenAgeSection'
import PunicWarsSection from '@/components/PunicWarsSection'
import FallSection from '@/components/FallSection'
import LegacySection from '@/components/LegacySection'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useEffect(() => {
    // Initialize scroll animations
    gsap.fromTo('.fade-in',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.fade-in',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }, [])

  return (
    <main className="relative">
      <IntroSection />
      <FoundingSection />
      <GoldenAgeSection />
      <PunicWarsSection />
      <FallSection />
      <LegacySection />
    </main>
  )
}