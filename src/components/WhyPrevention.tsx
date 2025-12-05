'use client'

import { motion } from 'framer-motion'
import { Shield, AlertCircle, AlertTriangle } from 'lucide-react'

export default function WhyPrevention() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const cards = [
    {
      icon: Shield,
      title: 'Control preventiv',
      price: '150-300 lei/an',
      time: '30 minute, de 2 ori pe an',
      result: 'Dinți sănătoși toată viața',
      color: 'from-green-50 to-green-100',
      iconColor: 'text-green-600',
      borderColor: 'border-green-200',
    },
    {
      icon: AlertCircle,
      title: 'Carie netratată',
      price: '500-2.000 lei',
      time: '2-3 ședințe',
      result: 'Problemă rezolvată, dar putea fi evitată',
      color: 'from-yellow-50 to-yellow-100',
      iconColor: 'text-yellow-600',
      borderColor: 'border-yellow-200',
    },
    {
      icon: AlertTriangle,
      title: 'Problemă neglijată ani de zile',
      price: '3.000-15.000 lei',
      time: 'Luni de tratament',
      result: 'Implanturi, proteze, durere',
      color: 'from-red-50 to-red-100',
      iconColor: 'text-red-600',
      borderColor: 'border-red-200',
    },
  ]

  return (
    <section id="preventie" className="py-20 lg:py-32 bg-gradient-to-b from-background to-white">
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
            Știai că <span className="text-primary">90% din problemele dentare</span> se pot evita?
          </h2>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-12">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-gradient-to-br ${card.color} border-2 ${card.borderColor} rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300`}
            >
              <div className={`${card.iconColor} mb-4`}>
                <card.icon className="w-12 h-12" />
              </div>

              <h3 className="font-display font-bold text-xl text-textPrimary mb-4">
                {card.title}
              </h3>

              <div className="space-y-3">
                <div>
                  <p className="text-sm text-textSecondary mb-1">Preț:</p>
                  <p className="font-bold text-lg text-textPrimary">{card.price}</p>
                </div>

                <div>
                  <p className="text-sm text-textSecondary mb-1">Timp:</p>
                  <p className="font-semibold text-textPrimary">{card.time}</p>
                </div>

                <div>
                  <p className="text-sm text-textSecondary mb-1">Rezultat:</p>
                  <p className="text-textPrimary">{card.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Message & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-xl text-textPrimary mb-6 max-w-2xl mx-auto">
            Nu te judecăm dacă ai amânat. <span className="font-semibold">Te ajutăm să nu mai fie nevoie să amâni.</span>
          </p>

          <button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 inline-flex items-center gap-2"
          >
            <Shield className="w-5 h-5" />
            Programează un control preventiv
          </button>
        </motion.div>
      </div>
    </section>
  )
}
