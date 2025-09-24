'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

export default function IntroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // Title animation
    if (titleRef.current) {
      gsap.fromTo(titleRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 2, delay: 0.5 }
      )
    }
  }, [])

  return (
    <section className="min-h-screen relative bg-gradient-to-br from-carthage-deep-blue via-carthage-mediterranean-blue to-slate-900 text-white overflow-hidden flex items-center justify-center mediterranean-texture">
      {/* Mediterranean-inspired background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.2),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(220,38,38,0.1),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-carthage-deep-blue/95 via-carthage-mediterranean-blue/90 to-slate-900/95" />
        
        {/* Floating golden particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-carthage-gold rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-carthage-sandy-gold rounded-full animate-pulse opacity-40 animation-delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-carthage-gold rounded-full animate-pulse opacity-50 animation-delay-2000"></div>
        <div className="absolute top-1/3 right-20 w-1 h-1 bg-carthage-sandy-gold rounded-full animate-pulse opacity-30 animation-delay-3000"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-6 py-3 bg-carthage-gold/20 backdrop-blur-sm rounded-full border border-carthage-gold/30 text-sm font-medium text-carthage-sand mb-8 glow-gold">
            <span className="w-2 h-2 bg-carthage-gold rounded-full mr-3 animate-pulse"></span>
            814 BC - 146 BC
          </div>
        </motion.div>

        <motion.h1 
          ref={titleRef}
          className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 bg-gradient-to-r from-carthage-gold via-carthage-sandy-gold to-carthage-sand bg-clip-text text-transparent leading-tight drop-shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          CARTHAGE
        </motion.h1>
        
        <motion.p 
          className="text-2xl md:text-3xl font-light mb-12 text-carthage-sand/90 max-w-4xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          The Mediterranean superpower that challenged Rome and shaped ancient history
        </motion.p>
        
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p className="text-lg text-slate-400 leading-relaxed mb-8">
            Journey through six centuries of Carthaginian civilization, from Phoenician trading post 
            to Mediterranean empire, through legendary conflicts with Rome to its ultimate legacy.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="px-8 py-4 bg-carthage-gold/10 backdrop-blur-sm rounded-2xl border border-carthage-gold/20 marble-texture hover:bg-carthage-gold/20 transition-all duration-300 glow-gold">
              <div className="text-sm text-carthage-sand/70 font-medium">Founded</div>
              <div className="text-2xl font-bold text-carthage-gold">814 BC</div>
            </div>
            <div className="px-8 py-4 bg-carthage-sandy-gold/10 backdrop-blur-sm rounded-2xl border border-carthage-sandy-gold/20 marble-texture hover:bg-carthage-sandy-gold/20 transition-all duration-300">
              <div className="text-sm text-carthage-sand/70 font-medium">Peak Population</div>
              <div className="text-2xl font-bold text-carthage-sandy-gold">400,000+</div>
            </div>
            <div className="px-8 py-4 bg-carthage-crimson/10 backdrop-blur-sm rounded-2xl border border-carthage-crimson/20 marble-texture hover:bg-carthage-crimson/20 transition-all duration-300 glow-crimson">
              <div className="text-sm text-carthage-sand/70 font-medium">Empire Span</div>
              <div className="text-2xl font-bold text-carthage-crimson">3 Continents</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}