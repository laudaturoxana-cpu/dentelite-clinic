'use client'

import { motion } from 'framer-motion'
import { Scan, Radiation, Zap, Microscope, Box, Heart } from 'lucide-react'

export default function Technology() {
  const technologies = [
    {
      icon: Scan,
      title: 'Scanner intraoral 3D',
      description: 'Amprente digitale în 2 minute. Fără paste dezagreabile, fără disconfort.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Radiation,
      title: 'Radiografie digitală low-dose',
      description: 'Imagini precise cu 90% mai puțină radiație decât metodele clasice.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Zap,
      title: 'Laser dentar',
      description: 'Tratamente minim invazive, vindecare rapidă, mai puțină anestezie.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Microscope,
      title: 'Microscop dentar',
      description: 'Precizie maximă pentru tratamente de canal și intervenții complexe.',
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: Box,
      title: 'CAD/CAM – Coroane în aceeași zi',
      description: 'Restaurări ceramice realizate pe loc. Vii o dată, pleci cu dintele gata.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Heart,
      title: 'Sedare conștientă',
      description: 'Pentru cei cu anxietate dentară. Tratament relaxat, fără amintiri neplăcute.',
      color: 'from-rose-500 to-pink-500',
    },
  ]

  return (
    <section id="tehnologie" className="py-20 lg:py-32 bg-gradient-to-b from-white to-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-textPrimary mb-4">
            Investim în tehnologie ca tu să investești{' '}
            <span className="text-primary">mai puțin timp în scaun</span>
          </h2>
        </motion.div>

        {/* Technology Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-12">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className={`bg-gradient-to-br ${tech.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <tech.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-display font-bold text-xl text-textPrimary mb-3">
                  {tech.title}
                </h3>

                <p className="text-textSecondary leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-xl text-textPrimary max-w-2xl mx-auto italic">
            „Tehnologia nu înlocuiește medicul. Îl ajută să fie și mai bun pentru tine."
          </p>
        </motion.div>
      </div>
    </section>
  )
}
