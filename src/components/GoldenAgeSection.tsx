'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function GoldenAgeSection() {
  const shipsRef = useRef<HTMLDivElement>(null)
  const harborRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Animate ships moving across the map
    if (shipsRef.current) {
      const ships = shipsRef.current.querySelectorAll('.ship')

      ships.forEach((ship, index) => {
        gsap.fromTo(ship,
          { x: -100, opacity: 0 },
          {
            x: 400,
            opacity: 1,
            duration: 4,
            delay: index * 0.8,
            repeat: -1,
            repeatDelay: 2,
            scrollTrigger: {
              trigger: shipsRef.current,
              start: 'top 70%',
              end: 'bottom 30%',
              toggleActions: 'play pause resume pause'
            }
          }
        )
      })
    }

    // Harbor animation
    if (harborRef.current) {
      gsap.fromTo(harborRef.current.querySelectorAll('.harbor-element'),
        { scale: 0, rotation: 180 },
        {
          scale: 1,
          rotation: 0,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: harborRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }
  }, [])

  return (
    <section className="min-h-screen py-20 bg-gradient-to-br from-black via-gray-900 to-black ancient-pattern">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16 fade-in"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="mb-12">
            <div className="inline-flex items-center px-6 py-3 bg-yellow-500/20 backdrop-blur-sm rounded-full text-sm font-medium text-yellow-400 border border-yellow-500/30 mb-8">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3 animate-pulse"></span>
              6th - 3rd Century BC
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-8 drop-shadow-lg">
              Golden Age
            </h2>
          </div>
          <div className="max-w-6xl mx-auto space-y-6 text-lg leading-relaxed text-gray-300">
            <p>
              At its zenith, Carthage commanded an empire that stretched from the Atlantic coasts
              of Morocco and Spain to the eastern Mediterranean. The city became the wealthiest
              in the ancient world, with a population exceeding 400,000 inhabitants.
            </p>
            <p>
              Carthaginian merchants pioneered new trade routes, sailing beyond the Pillars of
              Hercules into the Atlantic. They established trading posts along the African coast,
              reaching as far as modern-day Senegal, and possibly even circumnavigated Africa
              centuries before the Portuguese.
            </p>
            <p className="text-yellow-400 font-semibold">
              The city's famous circular harbors could accommodate over 220 warships, while its
              commercial port handled goods from across the known world - Spanish silver, British tin,
              African gold and ivory, and exotic spices from distant lands.
            </p>
          </div>

          {/* Daily Life & Culture Section */}
          <div className="mt-16 bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 max-w-6xl mx-auto border border-yellow-500/30">
            <h3 className="text-3xl font-bold text-yellow-400 mb-8 text-center">Daily Life in Carthage</h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-yellow-500/10 rounded-lg p-6 border border-yellow-500/30">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Social Classes</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• <strong>Aristocrats:</strong> Wealthy merchants and landowners</li>
                  <li>• <strong>Citizens:</strong> Free Carthaginians with voting rights</li>
                  <li>• <strong>Metics:</strong> Foreign residents and traders</li>
                  <li>• <strong>Slaves:</strong> War captives and purchased laborers</li>
                </ul>
              </div>

              <div className="bg-yellow-500/10 rounded-lg p-6 border border-yellow-500/30">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Food & Cuisine</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• <strong>Staples:</strong> Wheat, barley, olives, grapes</li>
                  <li>• <strong>Delicacies:</strong> Garum (fish sauce), honey cakes</li>
                  <li>• <strong>Beverages:</strong> Wine, beer, fruit juices</li>
                  <li>• <strong>Spices:</strong> Cinnamon, pepper from distant lands</li>
                </ul>
              </div>

              <div className="bg-yellow-500/10 rounded-lg p-6 border border-yellow-500/30">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Clothing & Fashion</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• <strong>Men:</strong> Tunics, cloaks, sandals</li>
                  <li>• <strong>Women:</strong> Long robes, jewelry, veils</li>
                  <li>• <strong>Elite:</strong> Purple-dyed fabrics (Tyrian purple)</li>
                  <li>• <strong>Accessories:</strong> Gold jewelry, amulets</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-lg p-6 border border-yellow-500/30">
              <h4 className="text-xl font-semibold text-yellow-400 mb-4">Festivals & Celebrations</h4>
              <div className="grid md:grid-cols-2 gap-6 text-gray-300">
                <div>
                  <p><strong>Festival of Tanit:</strong> Spring celebration honoring the goddess of fertility with dancing, music, and offerings of flowers and fruits.</p>
                </div>
                <div>
                  <p><strong>Harvest Festival:</strong> Autumn celebration thanking Baal Hammon for successful crops, featuring communal feasts and wine ceremonies.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Trade Network Animation */}
          <motion.div
            ref={shipsRef}
            className="relative fade-in"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-gray-800 to-black rounded-lg p-8 relative overflow-hidden h-80 shadow-2xl border border-yellow-500/30">
              {/* Background harbor image */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')`
                }}
              />
              <div className="relative z-10">
                <h3 className="text-yellow-400 text-xl font-semibold mb-4 text-center drop-shadow-lg">
                  Maritime Trade Empire
                </h3>

                {/* Animated ships */}
                <div className="ship absolute top-16 w-8 h-6 bg-yellow-500 rounded-sm opacity-80"></div>
                <div className="ship absolute top-32 w-6 h-4 bg-yellow-400 rounded-sm opacity-80"></div>
                <div className="ship absolute top-48 w-8 h-6 bg-yellow-500 rounded-sm opacity-80"></div>

                {/* Trade goods */}
                <div className="absolute bottom-8 left-4 text-yellow-400 text-sm drop-shadow-lg">
                  <div className="mb-2">• Purple Dye</div>
                  <div className="mb-2">• Pottery</div>
                  <div className="mb-2">• Wine & Oil</div>
                </div>

                <div className="absolute bottom-8 right-4 text-yellow-400 text-sm drop-shadow-lg">
                  <div className="mb-2">• Gold & Silver</div>
                  <div className="mb-2">• Ivory</div>
                  <div className="mb-2">• Grain</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Harbor Visualization */}
          <motion.div
            ref={harborRef}
            className="fade-in"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-gray-800 to-black rounded-lg p-8 border border-yellow-500/30">
              <h3 className="text-yellow-400 text-xl font-semibold mb-6 text-center">
                The Great Harbor of Carthage
              </h3>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="harbor-element bg-gray-800 rounded-lg p-4 shadow-md border border-yellow-500/30">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-2 bg-white rounded-sm mb-1"></div>
                      <div className="w-4 h-4 bg-white rounded-sm"></div>
                    </div>
                  </div>
                  <div className="font-semibold text-yellow-400">Temples</div>
                  <div className="text-sm text-gray-300">Sacred to Tanit & Moloch</div>
                </div>

                <div className="harbor-element bg-gray-800 rounded-lg p-4 shadow-md border border-yellow-500/30">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-1">
                      <div className="w-2 h-2 bg-black rounded-sm"></div>
                      <div className="w-2 h-2 bg-black rounded-sm"></div>
                      <div className="w-2 h-2 bg-black rounded-sm"></div>
                      <div className="w-2 h-2 bg-black rounded-sm"></div>
                    </div>
                  </div>
                  <div className="font-semibold text-yellow-400">Markets</div>
                  <div className="text-sm text-gray-300">Global trade hub</div>
                </div>

                <div className="harbor-element bg-gray-800 rounded-lg p-4 shadow-md border border-yellow-500/30">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-6 bg-black rounded-sm"></div>
                      <div className="w-3 h-4 bg-black rounded-sm"></div>
                      <div className="w-2 h-6 bg-black rounded-sm"></div>
                    </div>
                  </div>
                  <div className="font-semibold text-yellow-400">Naval Base</div>
                  <div className="text-sm text-gray-300">220 warships</div>
                </div>

                <div className="harbor-element bg-gray-800 rounded-lg p-4 shadow-md border border-yellow-500/30">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                    <div className="flex flex-col items-center space-y-1">
                      <div className="w-6 h-1 bg-black rounded-sm"></div>
                      <div className="w-4 h-1 bg-black rounded-sm"></div>
                      <div className="w-5 h-1 bg-black rounded-sm"></div>
                    </div>
                  </div>
                  <div className="font-semibold text-yellow-400">Workshops</div>
                  <div className="text-sm text-gray-300">Crafts & metalwork</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Religion & Government Section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Religion & Rituals */}
            <motion.div
              className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-yellow-500/30"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-yellow-400 mb-6">Religion & Rituals</h3>

              <div className="space-y-6">
                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">Tanit - The Great Goddess</h4>
                  <p className="text-gray-300">
                    Chief deity of Carthage, goddess of fertility, motherhood, and the moon.
                    Her symbol - a triangle topped with a horizontal line and circle - appeared
                    throughout the empire. Temples dedicated to her were centers of community life.
                  </p>
                </div>

                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">Baal Hammon - Lord of the Brazier</h4>
                  <p className="text-gray-300">
                    Supreme male deity, god of fertility and vegetation. Often depicted as a bearded
                    man with ram's horns. His cult involved elaborate ceremonies and was particularly
                    important for agricultural success and protection of the city.
                  </p>
                </div>

                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">Sacred Practices & Debates</h4>
                  <p className="text-gray-300">
                    Archaeological evidence from the Tophet (sacred precinct) shows infant burials
                    with inscriptions to Tanit and Baal Hammon. Modern scholars debate whether these
                    represent child sacrifice (as Roman sources claimed) or natural infant mortality
                    with religious burial rites.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Government & Politics */}
            <motion.div
              className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-yellow-500/30"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-yellow-400 mb-6">Government & Politics</h3>

              <div className="space-y-6">
                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">Republican System</h4>
                  <p className="text-gray-300">
                    Carthage operated as a republic centuries before Rome. Power was shared between
                    elected officials, a senate of elders, and popular assemblies. This system
                    balanced aristocratic and democratic elements.
                  </p>
                </div>

                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">The Suffetes</h4>
                  <p className="text-gray-300">
                    Two chief magistrates elected annually, similar to Roman consuls. They presided
                    over the government, commanded armies, and administered justice. Famous suffetes
                    included members of the Barca and Mago families.
                  </p>
                </div>

                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">Council of Elders</h4>
                  <p className="text-gray-300">
                    A senate of 300 wealthy citizens who advised on policy, controlled finances,
                    and made decisions about war and peace. Unlike Rome's senate, membership was
                    based on wealth rather than birth, making it more meritocratic.
                  </p>
                </div>

                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">Differences from Rome</h4>
                  <p className="text-gray-300">
                    Carthage was more commercially focused, less militaristic in culture, and more
                    tolerant of local customs in conquered territories. They preferred trade agreements
                    to direct rule, creating a looser but more profitable empire.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Carthaginian Economy Section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <motion.div
            className="bg-gradient-to-r from-gray-800 to-black rounded-2xl p-8 shadow-xl border border-yellow-500/30"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-yellow-400 mb-8 text-center">Carthaginian Economy</h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-yellow-500/10 rounded-lg p-6 border border-yellow-500/30">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Agriculture</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• <strong>Innovation:</strong> Advanced irrigation systems</li>
                  <li>• <strong>Crops:</strong> Wheat, barley, olives, grapes</li>
                  <li>• <strong>Techniques:</strong> Crop rotation, fertilization</li>
                  <li>• <strong>Exports:</strong> Wine, olive oil, grain</li>
                  <li>• <strong>Mago's Manual:</strong> Famous agricultural treatise</li>
                </ul>
              </div>

              <div className="bg-yellow-500/10 rounded-lg p-6 border border-yellow-500/30">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Trade Goods</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• <strong>Luxury:</strong> Tyrian purple dye, silk</li>
                  <li>• <strong>Metals:</strong> Spanish silver, British tin</li>
                  <li>• <strong>Exotic:</strong> African ivory, gold, animals</li>
                  <li>• <strong>Spices:</strong> Cinnamon, pepper, incense</li>
                  <li>• <strong>Crafts:</strong> Jewelry, glassware, pottery</li>
                </ul>
              </div>

              <div className="bg-yellow-500/10 rounded-lg p-6 border border-yellow-500/30">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Coinage</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• <strong>Materials:</strong> Gold, silver, bronze</li>
                  <li>• <strong>Symbols:</strong> Palm trees, horses, elephants</li>
                  <li>• <strong>Standards:</strong> Consistent weights and purity</li>
                  <li>• <strong>Trade:</strong> Accepted across Mediterranean</li>
                  <li>• <strong>Innovation:</strong> Early banking systems</li>
                </ul>
              </div>

              <div className="bg-yellow-500/10 rounded-lg p-6 border border-yellow-500/30">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Wealth Management</h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• <strong>Banking:</strong> Credit and loan systems</li>
                  <li>• <strong>Investment:</strong> Trade expeditions, colonies</li>
                  <li>• <strong>Insurance:</strong> Maritime risk sharing</li>
                  <li>• <strong>Taxation:</strong> Tribute from colonies</li>
                  <li>• <strong>Monopolies:</strong> Controlled key trade routes</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-lg p-6 border border-yellow-500/30">
              <h4 className="text-xl font-semibold text-yellow-400 mb-4 text-center">Economic Innovations</h4>
              <div className="grid md:grid-cols-3 gap-6 text-gray-300">
                <div className="text-center">
                  <div className="text-2xl mb-2">🏦</div>
                  <p><strong>Banking Networks:</strong> Credit systems connecting Mediterranean cities</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">📊</div>
                  <p><strong>Market Analysis:</strong> Sophisticated understanding of supply and demand</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">🚢</div>
                  <p><strong>Maritime Insurance:</strong> Risk-sharing for dangerous sea voyages</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}