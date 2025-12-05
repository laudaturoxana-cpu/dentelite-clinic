'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Zap, CreditCard, CheckCircle2 } from 'lucide-react'

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const badges = [
    { icon: Clock, text: 'Program prelungit până la 21:00' },
    { icon: Zap, text: 'Tehnologie digitală de ultimă generație' },
    { icon: CheckCircle2, text: 'Consultație inițială gratuită' },
    { icon: CreditCard, text: 'Plată în rate fără dobândă' },
  ]

  return (
    <section id="acasa" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-secondary/5" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-4xl lg:text-6xl text-textPrimary mb-6 leading-tight"
          >
            Un zâmbet sănătos nu se amână.{' '}
            <span className="text-primary">Se programează.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg lg:text-xl text-textSecondary mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            Știm că ești ocupat. De aceea am creat o experiență stomatologică rapidă, nedureroasă
            și fără surprize. <span className="font-semibold text-textPrimary">Prevenția de azi îți salvează timpul și banii de mâine.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <button
              onClick={() => scrollToSection('contact')}
              className="group bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Programează consultația gratuită
            </button>
            <button
              onClick={() => scrollToSection('servicii')}
              className="bg-white hover:bg-gray-50 text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg"
            >
              Vezi serviciile noastre
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <badge.icon className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-sm text-textPrimary text-left">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
    </section>
  )
}
