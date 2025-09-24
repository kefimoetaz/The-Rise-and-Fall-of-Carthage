'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function PunicWarsSection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const hannibalRef = useRef<HTMLDivElement>(null)
  const [activeWar, setActiveWar] = useState(0)

  const wars = [
    {
      title: "First Punic War",
      period: "264-241 BC",
      description: "The longest continuous war in ancient history began over Sicily. Rome, initially a land power, built its first major fleet using captured Carthaginian ships as models. The war featured massive naval battles, including the Battle of Mylae where Rome first defeated Carthage at sea using innovative boarding tactics.",
      outcome: "Roman victory - Carthage loses Sicily and pays massive war indemnity"
    },
    {
      title: "Second Punic War", 
      period: "218-201 BC",
      description: "Hannibal Barca's legendary campaign brought the war to Roman soil. After his impossible Alpine crossing, he won crushing victories at Trebia, Lake Trasimene, and Cannae - where he encircled and annihilated the largest Roman army ever assembled. For 16 years, he remained undefeated on Italian soil.",
      outcome: "Roman victory - Scipio Africanus defeats Hannibal at Zama, Carthage loses Spain"
    },
    {
      title: "Third Punic War",
      period: "149-146 BC", 
      description: "Cato the Elder's relentless cry 'Carthage must be destroyed' led to Rome's final assault. Despite Carthage's peaceful compliance with Roman demands, Rome besieged the city for three years. The heroic defense was led by Hasdrubal, but the city fell to Scipio Aemilianus.",
      outcome: "Total destruction - 50,000 survivors sold into slavery, city razed and cursed"
    }
  ]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Timeline animation
    if (timelineRef.current) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 60%',
          end: 'bottom 40%',
          scrub: 1
        }
      })

      timeline.fromTo('.war-marker',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.3, duration: 0.5 }
      )
    }

    // Hannibal crossing Alps animation
    if (hannibalRef.current) {
      gsap.fromTo(hannibalRef.current.querySelector('.hannibal-army'),
        { x: -200, opacity: 0 },
        {
          x: 100,
          opacity: 1,
          duration: 4,
          scrollTrigger: {
            trigger: hannibalRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }
  }, [])

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 relative mediterranean-texture">
      {/* Mediterranean war-themed background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')`
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(234,179,8,0.2),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(234,179,8,0.1),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-gray-900/90 to-black/95" />
        
        {/* Floating crimson particles for war theme */}
        <div className="absolute top-32 left-16 w-1 h-1 bg-yellow-500 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-64 right-24 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse opacity-40 animation-delay-1000"></div>
        <div className="absolute bottom-48 left-1/3 w-1 h-1 bg-yellow-500 rounded-full animate-pulse opacity-50 animation-delay-2000"></div>
      </div>
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="mb-12">
            <div className="inline-flex items-center px-6 py-3 bg-carthage-crimson/20 backdrop-blur-sm rounded-full border border-carthage-crimson/30 text-sm font-medium text-carthage-sand mb-8 glow-crimson">
              <span className="w-2 h-2 bg-carthage-crimson rounded-full mr-3 animate-pulse"></span>
              264-146 BC
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-carthage-gold mb-8 drop-shadow-2xl">
              The Punic Wars
            </h2>
            <p className="text-2xl text-carthage-sand/90 max-w-4xl mx-auto leading-relaxed">
              Three conflicts that shaped the ancient world
            </p>
          </div>
        </motion.div>

        {/* Wars Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-20">
          {wars.map((war, index) => (
            <motion.div
              key={index}
              className="bg-carthage-deep-blue/40 backdrop-blur-sm rounded-3xl p-8 border border-carthage-gold/20 hover:border-carthage-crimson/40 transition-all duration-300 hover:shadow-2xl hover:scale-105 group marble-texture glow-gold"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-carthage-crimson to-carthage-gold rounded-2xl flex items-center justify-center glow-crimson">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <div className="text-sm text-slate-400 font-medium">{war.period}</div>
                </div>
                <h3 className="text-2xl font-bold text-carthage-gold mb-4 group-hover:text-carthage-sandy-gold transition-colors">{war.title}</h3>
              </div>
              
              <p className="text-slate-300 leading-relaxed mb-6 text-sm">
                {war.description}
              </p>
              
              <div className="pt-4 border-t border-white/10">
                <div className="text-xs text-slate-400 mb-1">OUTCOME</div>
                <p className="text-red-300 font-medium text-sm">
                  {war.outcome}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hannibal Section */}
        <motion.div 
          className="bg-gradient-to-r from-black/60 to-gray-800/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-yellow-400/30"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-3">
              Hannibal Barca
            </h3>
            <p className="text-xl text-amber-300 mb-2">247-183 BC</p>
            <p className="text-lg text-orange-300">The Greatest Military Mind in History</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <div className="bg-gray-800/30 rounded-lg p-4">
                <h4 className="text-yellow-400 font-semibold mb-2">The Oath</h4>
                <p className="text-gray-200 text-sm">
                  At age 9, swore eternal hatred against Rome before his father Hamilcar Barca. 
                  This oath would drive him to become Rome's greatest nightmare.
                </p>
              </div>
              
              <div className="bg-gray-800/30 rounded-lg p-4">
                <h4 className="text-yellow-400 font-semibold mb-2">The Crossing</h4>
                <p className="text-gray-200 text-sm">
                  218 BC: Led 90,000 infantry, 12,000 cavalry, and 37 war elephants across the Alps 
                  in 15 days - one of history's most audacious military feats.
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-800/30 rounded-lg p-4">
                <h4 className="text-yellow-400 font-semibold mb-2">The Terror</h4>
                <p className="text-gray-200 text-sm">
                  For 16 years, terrorized Rome on Italian soil, never losing a single battle. 
                  His psychological warfare was as devastating as his tactics.
                </p>
              </div>
              
              <div className="bg-gray-800/30 rounded-lg p-4">
                <h4 className="text-yellow-400 font-semibold mb-2">The Masterpiece</h4>
                <p className="text-gray-200 text-sm">
                  Battle of Cannae (216 BC): Encircled and annihilated 70,000 Romans in one day. 
                  Still studied in military academies worldwide.
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center bg-black/50 rounded-xl p-6">
            <blockquote className="text-2xl md:text-3xl text-amber-300 italic mb-3">
              "We will either find a way or make one"
            </blockquote>
            <cite className="text-gray-400">- Hannibal's motto before crossing the Alps</cite>
          </div>
        </motion.div>

        {/* Military Organization Section */}
        <motion.div 
          className="mt-20 bg-gradient-to-r from-black/70 to-gray-800/70 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-yellow-400/20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-yellow-400 mb-8 text-center">Carthaginian Military Organization</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="text-yellow-400 font-semibold mb-3">War Elephants</h4>
              <p className="text-gray-200 text-sm">
                North African forest elephants trained for battle. Smaller than Asian elephants 
                but fierce in combat. Hannibal famously brought 37 across the Alps, though most 
                died in the harsh mountain crossing.
              </p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="text-yellow-400 font-semibold mb-3">Mercenary System</h4>
              <p className="text-gray-200 text-sm">
                Professional armies of Numidian cavalry, Balearic slingers, Spanish infantry, 
                and Celtic warriors. This diversity was both a strength (varied skills) and 
                weakness (loyalty issues).
              </p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="text-yellow-400 font-semibold mb-3">Naval Technology</h4>
              <p className="text-gray-200 text-sm">
                Masters of naval warfare with quinqueremes (five-banked warships), advanced 
                navigation techniques, and innovative harbor designs. Their circular military 
                harbor was an engineering marvel.
              </p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="text-yellow-400 font-semibold mb-3">Strategic Doctrine</h4>
              <p className="text-gray-200 text-sm">
                Emphasized mobility, deception, and economic warfare. Preferred to avoid 
                direct confrontation, using superior logistics and local knowledge to 
                outmaneuver enemies.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Famous Battles Section */}
        <motion.div 
          className="mt-12 bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-orange-400/30"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-orange-300 mb-8 text-center">Famous Battles</h3>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gray-800/40 rounded-lg p-6">
                <h4 className="text-yellow-400 font-semibold mb-3">Battle of Trebia (218 BC)</h4>
                <p className="text-gray-200 text-sm mb-3">
                  Hannibal's first major victory in Italy. Used a feigned retreat to lure Roman 
                  legions across the icy Trebia River, then attacked with hidden forces from 
                  the flanks and rear.
                </p>
                <div className="text-orange-300 text-xs">
                  <strong>Result:</strong> 20,000+ Roman casualties, established Hannibal's reputation
                </div>
              </div>

              <div className="bg-gray-800/40 rounded-lg p-6">
                <h4 className="text-yellow-400 font-semibold mb-3">Battle of Lake Trasimene (217 BC)</h4>
                <p className="text-gray-200 text-sm mb-3">
                  Masterpiece of ambush warfare. Hannibal positioned his army in hills overlooking 
                  the lake, then attacked the Roman column in morning fog. The Romans were trapped 
                  between the army and the lake.
                </p>
                <div className="text-orange-300 text-xs">
                  <strong>Result:</strong> Entire Roman army destroyed, consul Flaminius killed
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-800/40 rounded-lg p-6">
                <h4 className="text-yellow-400 font-semibold mb-3">Battle of Cannae (216 BC)</h4>
                <p className="text-gray-200 text-sm mb-3">
                  Hannibal's greatest victory and one of history's most studied battles. Used a 
                  double envelopment (pincer movement) to surround and annihilate the largest 
                  Roman army ever assembled.
                </p>
                <div className="text-orange-300 text-xs">
                  <strong>Result:</strong> 70,000 Romans killed, including 80 senators
                </div>
              </div>

              <div className="bg-gray-800/40 rounded-lg p-6">
                <h4 className="text-yellow-400 font-semibold mb-3">Battle of Zama (202 BC)</h4>
                <p className="text-gray-200 text-sm mb-3">
                  Scipio Africanus finally defeated Hannibal using his own tactics against him. 
                  Roman cavalry and Numidian allies neutralized Carthaginian elephants and 
                  outflanked the enemy.
                </p>
                <div className="text-orange-300 text-xs">
                  <strong>Result:</strong> End of Second Punic War, Carthaginian defeat
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-red-900/30 rounded-lg p-6">
            <h4 className="text-yellow-400 font-semibold mb-3">The Mercenary War (241-237 BC)</h4>
            <p className="text-gray-200">
              After the First Punic War, unpaid mercenaries and African subjects rebelled against 
              Carthage. This brutal conflict, called the "Truceless War," nearly destroyed Carthage 
              before Hamilcar Barca (Hannibal's father) finally crushed the rebellion. The war 
              demonstrated both Carthage's dependence on mercenaries and their resilience in crisis.
            </p>
          </div>
        </motion.div>

        {/* Rome vs Carthage Comparison */}
        <motion.div 
          className="mt-12 bg-gradient-to-r from-blue-900/60 to-red-900/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-yellow-400/30"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-yellow-400 mb-8 text-center">Rome vs Carthage: Clash of Civilizations</h3>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Carthage Column */}
            <div className="bg-blue-900/40 rounded-lg p-6">
              <h4 className="text-2xl font-bold text-blue-300 mb-6 text-center">Carthage</h4>
              
              <div className="space-y-4">
                <div className="bg-blue-800/30 rounded p-4">
                  <h5 className="text-blue-200 font-semibold mb-2">Military</h5>
                  <p className="text-gray-200 text-sm">
                    Professional mercenary armies, superior naval technology, war elephants, 
                    emphasis on mobility and strategy over brute force.
                  </p>
                </div>

                <div className="bg-blue-800/30 rounded p-4">
                  <h5 className="text-blue-200 font-semibold mb-2">Government</h5>
                  <p className="text-gray-200 text-sm">
                    Merchant republic, wealth-based aristocracy, elected suffetes, 
                    Council of Elders, more democratic elements.
                  </p>
                </div>

                <div className="bg-blue-800/30 rounded p-4">
                  <h5 className="text-blue-200 font-semibold mb-2">Culture</h5>
                  <p className="text-gray-200 text-sm">
                    Cosmopolitan, trade-focused, tolerant of local customs, 
                    Phoenician heritage, maritime civilization.
                  </p>
                </div>

                <div className="bg-blue-800/30 rounded p-4">
                  <h5 className="text-blue-200 font-semibold mb-2">Economy</h5>
                  <p className="text-gray-200 text-sm">
                    Commercial empire, banking, long-distance trade, 
                    agricultural innovation, wealth through commerce.
                  </p>
                </div>
              </div>
            </div>

            {/* Rome Column */}
            <div className="bg-red-900/40 rounded-lg p-6">
              <h4 className="text-2xl font-bold text-red-300 mb-6 text-center">Rome</h4>
              
              <div className="space-y-4">
                <div className="bg-red-800/30 rounded p-4">
                  <h5 className="text-red-200 font-semibold mb-2">Military</h5>
                  <p className="text-gray-200 text-sm">
                    Citizen legions, disciplined infantry, engineering prowess, 
                    emphasis on discipline and direct confrontation.
                  </p>
                </div>

                <div className="bg-red-800/30 rounded p-4">
                  <h5 className="text-red-200 font-semibold mb-2">Government</h5>
                  <p className="text-gray-200 text-sm">
                    Military republic, birth-based aristocracy, consuls and senate, 
                    more oligarchic, expansion-focused.
                  </p>
                </div>

                <div className="bg-red-800/30 rounded p-4">
                  <h5 className="text-red-200 font-semibold mb-2">Culture</h5>
                  <p className="text-gray-200 text-sm">
                    Military-agricultural, assimilationist, Roman law imposed, 
                    Latin culture, land-based civilization.
                  </p>
                </div>

                <div className="bg-red-800/30 rounded p-4">
                  <h5 className="text-red-200 font-semibold mb-2">Economy</h5>
                  <p className="text-gray-200 text-sm">
                    Agricultural base, conquest-driven, slave labor, 
                    tribute system, wealth through territorial expansion.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-yellow-900/30 rounded-lg p-6 text-center">
            <h5 className="text-yellow-300 font-semibold mb-3">The Fundamental Conflict</h5>
            <p className="text-gray-200">
              This was more than a war between two cities - it was a clash between two completely 
              different ways of organizing civilization. Carthage represented the cosmopolitan, 
              commercial, sea-based model of empire, while Rome embodied the military, territorial, 
              land-based approach. Only one vision could dominate the Mediterranean.
            </p>
          </div>
        </motion.div>
        
      </div>
    </section>
  )
}