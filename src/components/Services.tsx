'use client'

import { motion } from 'framer-motion'
import { Shield, Activity, Sparkles, Smile, Anchor, Baby, ChevronRight } from 'lucide-react'

export default function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const services = [
    {
      icon: Shield,
      title: 'Prevenție & Igienă',
      description: 'Consultație și plan de tratament, detartraj și periaj profesional, fluoruri și sigilări',
      items: [
        'Consultație și plan de tratament',
        'Detartraj și periaj profesional',
        'Fluoruri și sigilări',
        'Radiografii digitale',
        'Program personalizat de prevenție',
      ],
      color: 'from-green-50 to-green-100',
      iconColor: 'text-green-600',
    },
    {
      icon: Activity,
      title: 'Tratamente generale',
      description: 'Tratarea cariilor, tratamente de canal, extracții, tratamentul afecțiunilor gingivale',
      items: [
        'Tratarea cariilor (obturații estetice)',
        'Tratamente de canal (endodonție)',
        'Extracții simple și chirurgicale',
        'Tratamentul afecțiunilor gingivale',
      ],
      color: 'from-blue-50 to-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      icon: Sparkles,
      title: 'Estetică dentară',
      description: 'Albire dentară profesională, fațete dentare, bonding, redesign zâmbet',
      items: [
        'Albire dentară profesională',
        'Fațete dentare (veneers)',
        'Bonding dentar',
        'Conturare și redesign zâmbet',
        'Coroane integral ceramice',
      ],
      color: 'from-yellow-50 to-yellow-100',
      iconColor: 'text-yellow-600',
    },
    {
      icon: Smile,
      title: 'Ortodonție',
      description: 'Aparate dentare clasice, aparate ceramice, Invisalign & alignere transparente',
      items: [
        'Aparate dentare clasice',
        'Aparate ceramice (discrete)',
        'Invisalign & alignere transparente',
        'Contenție și menținere rezultate',
      ],
      color: 'from-purple-50 to-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      icon: Anchor,
      title: 'Implantologie & Protetică',
      description: 'Implanturi dentare premium, proteze fixe pe implanturi, punți dentare',
      items: [
        'Implanturi dentare premium',
        'Proteze fixe pe implanturi',
        'Punți dentare',
        'Proteze mobile moderne',
      ],
      color: 'from-indigo-50 to-indigo-100',
      iconColor: 'text-indigo-600',
    },
    {
      icon: Baby,
      title: 'Stomatologie pediatrică',
      description: 'Consultații pentru copii, sigilări preventive, tratamente blânde, fără teamă',
      items: [
        'Consultații pentru copii',
        'Sigilări preventive',
        'Tratamente blânde, fără teamă',
      ],
      color: 'from-pink-50 to-pink-100',
      iconColor: 'text-pink-600',
    },
  ]

  return (
    <section id="servicii" className="py-20 lg:py-32 bg-white">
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
            Tot ce ai nevoie pentru un zâmbet perfect,{' '}
            <span className="text-primary">sub același acoperiș</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-gradient-to-br ${service.color} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group`}
            >
              <div className={`${service.iconColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-12 h-12" />
              </div>

              <h3 className="font-display font-bold text-xl text-textPrimary mb-3">
                {service.title}
              </h3>

              <p className="text-textSecondary mb-4 text-sm leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-textPrimary">
                    <ChevronRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className="w-full bg-white hover:bg-primary hover:text-white text-primary font-semibold py-3 rounded-lg transition-all duration-300 border-2 border-transparent hover:border-primary"
              >
                Programează
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
