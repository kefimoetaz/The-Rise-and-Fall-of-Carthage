'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function LegacySection() {
  const ancientRef = useRef<HTMLDivElement>(null)
  const modernRef = useRef<HTMLDivElement>(null)
  const bridgeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split screen reveal
      gsap.fromTo(ancientRef.current,
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          scrollTrigger: {
            trigger: ancientRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      )

      gsap.fromTo(modernRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          scrollTrigger: {
            trigger: modernRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      )

      // Bridge animation
      gsap.fromTo(bridgeRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 2,
          delay: 1,
          scrollTrigger: {
            trigger: bridgeRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden flex items-center justify-center py-20 ancient-pattern">
      {/* Background image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-gray-900/90 to-black/95" />
        
        {/* Golden legacy particles */}
        <div className="absolute top-24 left-24 w-2 h-2 bg-yellow-500 rounded-full animate-pulse opacity-70"></div>
        <div className="absolute top-48 right-32 w-1 h-1 bg-yellow-400 rounded-full animate-pulse opacity-50 animation-delay-1000"></div>
        <div className="absolute bottom-32 left-1/3 w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse opacity-60 animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2 
          className="text-5xl md:text-7xl font-bold text-center text-yellow-400 mb-16 drop-shadow-2xl"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          Legacy
        </motion.h2>

        {/* Split comparison */}
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Ancient Carthage */}
          <div ref={ancientRef} className="text-center">
            <motion.div 
              className="bg-gradient-to-b from-yellow-500/20 to-yellow-600/20 rounded-lg p-8 mb-6 relative overflow-hidden shadow-2xl border border-yellow-500/30"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Ancient ruins background */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1074&auto=format&fit=crop')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-gray-800/80 to-black/90" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-yellow-400 mb-4">Ancient Carthage</h3>
                <div className="text-gray-300 space-y-2">
                  <p>• Great trading empire</p>
                  <p>• Master navigators</p>
                  <p>• Economic powerhouse</p>
                  <p>• Cultural melting pot</p>
                </div>
              </div>
            </motion.div>
            
            <div className="text-yellow-400 text-lg">
              814 BC - 146 BC
            </div>
          </div>

          {/* Bridge/Connection */}
          <div className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div 
              ref={bridgeRef}
              className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 origin-left"
            />
            <motion.div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-yellow-400 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Modern Tunis */}
          <div ref={modernRef} className="text-center">
            <motion.div 
              className="bg-gradient-to-b from-yellow-500/20 to-yellow-600/20 rounded-lg p-8 mb-6 relative overflow-hidden shadow-2xl border border-yellow-500/30"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Modern city background */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1074&auto=format&fit=crop')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-gray-800/80 to-black/90" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-yellow-400 mb-4">Modern Tunis</h3>
                <div className="text-gray-300 space-y-2">
                  <p>• Vibrant capital city</p>
                  <p>• Rich cultural heritage</p>
                  <p>• Archaeological treasures</p>
                  <p>• Living history</p>
                </div>
              </div>
            </motion.div>
            
            <div className="text-yellow-400 text-lg">
              Present Day
            </div>
          </div>
        </div>

        {/* Cultural impact */}
        <motion.div 
          className="mt-16 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-yellow-400 mb-6">Cultural Impact</h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <motion.div 
              className="bg-yellow-500/10 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <div className="flex flex-col space-y-1">
                  <div className="w-6 h-1 bg-black rounded-sm"></div>
                  <div className="w-5 h-1 bg-black rounded-sm"></div>
                  <div className="w-6 h-1 bg-black rounded-sm"></div>
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-yellow-400 mb-2">Language</h4>
              <p className="text-gray-300">Punic inscriptions still studied today</p>
            </motion.div>

            <motion.div 
              className="bg-yellow-500/10 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-3 bg-black rounded-t-sm"></div>
                  <div className="w-8 h-2 bg-black rounded-b-sm"></div>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-yellow-400 mb-2">Archaeology</h4>
              <p className="text-gray-300">Ruins reveal advanced civilization</p>
            </motion.div>

            <motion.div 
              className="bg-yellow-500/10 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-4 bg-black rounded-t-sm"></div>
                  <div className="w-4 h-2 bg-black rounded-b-sm"></div>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-yellow-400 mb-2">Literature</h4>
              <p className="text-gray-300">Inspired countless historical works</p>
            </motion.div>
          </div>

          <motion.div 
            className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 backdrop-blur-sm rounded-lg p-8 border border-yellow-500/30"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-2xl text-yellow-400 italic mb-4">
              "Though Carthage fell, its spirit of exploration, trade, and cultural exchange 
              continues to inspire us today."
            </blockquote>
            <div className="text-gray-300">
              From ancient harbors to modern ports, the legacy lives on.
            </div>
          </motion.div>
        </motion.div>

        {/* Enhanced Legacy Impact */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            <motion.div 
              className="bg-yellow-500/10 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="w-8 h-8 bg-black rounded-full"></div>
              </div>
              <h4 className="text-xl font-semibold text-yellow-400 mb-2">Maritime Innovation</h4>
              <p className="text-gray-300 text-sm">Advanced shipbuilding and navigation techniques that influenced Mediterranean seafaring for centuries</p>
            </motion.div>

            <motion.div 
              className="bg-yellow-500/10 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1">
                  <div className="w-2 h-2 bg-black rounded-sm"></div>
                  <div className="w-2 h-2 bg-black rounded-sm"></div>
                  <div className="w-2 h-2 bg-black rounded-sm"></div>
                  <div className="w-2 h-2 bg-black rounded-sm"></div>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-yellow-400 mb-2">Trade Networks</h4>
              <p className="text-gray-300 text-sm">Established global commerce patterns and economic systems still studied by modern economists</p>
            </motion.div>

            <motion.div 
              className="bg-yellow-500/10 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="flex flex-col space-y-1">
                  <div className="w-8 h-1 bg-black rounded-sm"></div>
                  <div className="w-6 h-1 bg-black rounded-sm"></div>
                  <div className="w-8 h-1 bg-black rounded-sm"></div>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-yellow-400 mb-2">Cultural Exchange</h4>
              <p className="text-gray-300 text-sm">Pioneered multicultural societies and diplomatic relations across diverse civilizations</p>
            </motion.div>

            <motion.div 
              className="bg-yellow-500/10 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-black rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-black rounded-full"></div>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-yellow-400 mb-2">Historical Inspiration</h4>
              <p className="text-gray-300 text-sm">Continues to inspire literature, films, and historical studies about ancient civilizations</p>
            </motion.div>
          </div>

          <motion.div 
            className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 backdrop-blur-sm rounded-xl p-8 border border-yellow-500/30 max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-yellow-400 mb-6">The Eternal Legacy</h3>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              Though Carthage fell to Roman might in 146 BC, its spirit of innovation, exploration, and cultural synthesis 
              continues to resonate through history. From the bustling markets of ancient Tunis to modern global trade networks, 
              the Carthaginian legacy of connecting distant worlds lives on.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="text-yellow-400 font-semibold">The Journey Continues</div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}