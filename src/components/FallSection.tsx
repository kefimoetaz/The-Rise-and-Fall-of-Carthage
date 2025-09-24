'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FallSection() {
  const ruinsRef = useRef<HTMLDivElement>(null)
  const legionsRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ruins fading animation
      gsap.fromTo(ruinsRef.current, 
        { opacity: 1, scale: 1 },
        {
          opacity: 0.3,
          scale: 0.8,
          scrollTrigger: {
            trigger: ruinsRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1
          }
        }
      )

      // Roman legions marching in
      gsap.fromTo(legionsRef.current,
        { x: -200, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 2,
          scrollTrigger: {
            trigger: legionsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      )

      // Quote reveal
      gsap.fromTo(quoteRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          delay: 0.5,
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-20 relative mediterranean-texture">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-800/85 via-slate-700/80 to-black/90" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="mb-12">
            <div className="inline-flex items-center px-6 py-3 bg-carthage-crimson/30 backdrop-blur-sm rounded-full border border-carthage-crimson/40 text-sm font-medium text-carthage-sand mb-8 glow-crimson">
              <span className="w-2 h-2 bg-carthage-crimson rounded-full mr-3 animate-pulse"></span>
              146 BC - The End
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-carthage-crimson mb-8 drop-shadow-2xl">
              The Fall
            </h2>
            <p className="text-2xl text-carthage-sand/90 max-w-4xl mx-auto leading-relaxed">
              After 700 years of existence, Carthage met its tragic end
            </p>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          
          {/* The Siege */}
          <motion.div
            className="bg-black/60 backdrop-blur-sm rounded-xl p-8 border border-red-500/30"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-orange-300 mb-6">The Three-Year Siege</h3>
            
            <div className="space-y-4 text-orange-100">
              <p>
                Despite offering complete surrender and compliance with all Roman demands, 
                Carthage was condemned to total destruction. Rome's determination to eliminate 
                their greatest rival forever had reached its final phase.
              </p>
              
              <div className="bg-gray-800/40 rounded-lg p-4">
                <h4 className="text-orange-300 font-semibold mb-2">The Defense</h4>
                <p className="text-sm">
                  Led by Hasdrubal the Boetharch, Carthaginian defenders fought house by house 
                  as Roman legions systematically destroyed the city. Citizens melted down gold 
                  and silver to make weapons, and women cut their hair to make bowstrings.
                </p>
              </div>
              
              <div className="bg-gray-800/40 rounded-lg p-4">
                <h4 className="text-orange-300 font-semibold mb-2">The End</h4>
                <p className="text-sm">
                  When the city finally fell, 50,000 survivors were sold into slavery. 
                  The Romans systematically destroyed every building and ritually cursed the site.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Key Figures */}
          <motion.div
            className="bg-black/60 backdrop-blur-sm rounded-xl p-8 border border-gray-500/30"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-orange-300 mb-6">Key Figures</h3>
            
            <div className="space-y-6">
              <div className="bg-gray-800/40 rounded-lg p-4">
                <h4 className="text-orange-300 font-semibold mb-2">Cato the Elder</h4>
                <p className="text-orange-100 text-sm mb-2">
                  Roman senator who ended every speech with "Carthage must be destroyed" 
                  (Carthago delenda est), driving Rome's obsession with Carthage's destruction.
                </p>
              </div>
              
              <div className="bg-gray-800/40 rounded-lg p-4">
                <h4 className="text-orange-300 font-semibold mb-2">Scipio Aemilianus</h4>
                <p className="text-orange-100 text-sm mb-2">
                  The Roman general who conquered Carthage. He reportedly wept as he watched 
                  the great city burn, knowing that Rome too might one day face the same fate.
                </p>
              </div>
              
              <div className="bg-gray-800/40 rounded-lg p-4">
                <h4 className="text-orange-300 font-semibold mb-2">Hasdrubal the Boetharch</h4>
                <p className="text-orange-100 text-sm mb-2">
                  Carthaginian commander who led the heroic but doomed defense of the city 
                  during the final siege.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Famous Quote Section */}
        <motion.div 
          className="bg-gradient-to-r from-black/80 to-gray-800/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-orange-400/40 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <blockquote className="text-3xl md:text-4xl text-orange-200 italic mb-6">
            "Carthago delenda est"
          </blockquote>
          <p className="text-xl text-orange-300 mb-4">
            "Carthage must be destroyed"
          </p>
          <cite className="text-orange-400 text-lg">
            - Cato the Elder (ended every speech with these words)
          </cite>
          
          <div className="mt-8 pt-8 border-t border-orange-500/30">
            <p className="text-orange-100 leading-relaxed max-w-4xl mx-auto">
              The legend of Romans sowing salt into Carthage's soil, while likely mythical, 
              symbolizes their determination to erase the city from history forever. 
              Thus ended the 118-year struggle between two civilizations that shaped the ancient world.
            </p>
          </div>
        </motion.div>
        
      </div>
    </section>
  )
}