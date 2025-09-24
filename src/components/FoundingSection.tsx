'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function FoundingSection() {
  const mapRef = useRef<HTMLDivElement>(null)
  const routesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Animate trade routes appearing
    if (routesRef.current) {
      const routes = routesRef.current.querySelectorAll('.trade-route')

      gsap.fromTo(routes,
        { strokeDasharray: 1000, strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 3,
          stagger: 0.5,
          scrollTrigger: {
            trigger: routesRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }
  }, [])

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-20 flex items-center">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          className="fade-in"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="mb-6">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-500/20 rounded-full text-sm font-medium text-yellow-400 mb-6 border border-yellow-500/30">
              814 BC
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-6">
              The Founding
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Founded by Phoenician settlers from Tyre around 814 BC, Carthage began as Qart-Hadasht
              ("New City") on the North African coast. The legendary Queen Dido cleverly negotiated
              for land "as much as could be covered by an ox hide" - then cut it into thin strips
              to encircle the hill of Byrsa.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-yellow-500/10 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30">
                <h4 className="font-semibold text-yellow-400 mb-3">Strategic Location</h4>
                <p className="text-gray-300">
                  Positioned at the Mediterranean's narrowest point, creating a natural chokepoint
                  for east-west trade routes.
                </p>
              </div>
              <div className="bg-yellow-500/10 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30">
                <h4 className="font-semibold text-yellow-400 mb-3">Phoenician Heritage</h4>
                <p className="text-gray-300">
                  Advanced maritime technology, the alphabet, and sophisticated trading practices
                  from their Tyrian ancestors.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-xl p-6 border border-yellow-500/30">
              <p className="text-yellow-300 font-medium">
                By the 6th century BC, Carthage had evolved from a simple trading post into the
                dominant naval and commercial power of the western Mediterranean.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          ref={mapRef}
          className="relative fade-in"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {/* Historical Mediterranean map with trade routes */}
          <div className="bg-gradient-to-br from-gray-800 to-black rounded-lg p-8 relative overflow-hidden shadow-2xl border border-yellow-500/30">
            <div className="text-center mb-4 font-semibold text-yellow-400 text-xl">
              Phoenician Trade Network
            </div>

            {/* Mediterranean Sea with background map */}
            <div className="w-full h-64 rounded relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')`
                }}
              />
              <div className="absolute inset-0 bg-gray-800/70 rounded">
                {/* Carthage */}
                <div className="absolute bottom-8 left-1/3 w-4 h-4 bg-yellow-500 rounded-full animate-pulse">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-semibold whitespace-nowrap text-yellow-400">
                    Carthage
                  </div>
                </div>

                {/* Trade routes */}
                <svg ref={routesRef} className="absolute inset-0 w-full h-full">
                  <path
                    className="trade-route"
                    d="M 120 200 Q 200 150 280 120"
                    stroke="#EAB308"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                  <path
                    className="trade-route"
                    d="M 120 200 Q 80 100 150 50"
                    stroke="#EAB308"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                  <path
                    className="trade-route"
                    d="M 120 200 Q 50 180 20 120"
                    stroke="#EAB308"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                </svg>

                {/* Other cities */}
                <div className="absolute top-12 right-16 w-2 h-2 bg-yellow-500 rounded-full">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-yellow-400">Tyre</div>
                </div>
                <div className="absolute top-16 left-12 w-2 h-2 bg-yellow-500 rounded-full">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-yellow-400">Gades</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>


      </div>
    </section>
  )
}