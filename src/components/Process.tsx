'use client'

import { motion } from 'framer-motion'
import { Calendar, ClipboardCheck, CheckCircle2, CalendarClock } from 'lucide-react'

export default function Process() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const steps = [
    {
      icon: Calendar,
      title: 'Programare rapidă',
      description: 'Online, telefonic sau pe WhatsApp. Îți confirmăm în maxim 2 ore.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: ClipboardCheck,
      title: 'Consultație completă',
      description: 'Evaluare detaliată, radiografii digitale, plan de tratament clar cu prețuri.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: CheckCircle2,
      title: 'Tratament eficient',
      description: 'Ședințe punctuale, fără așteptare, cu explicații la fiecare pas.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: CalendarClock,
      title: 'Plan de prevenție',
      description: 'Îți setăm reminder-e pentru controale. Nu mai uiți, nu mai amâni.',
      color: 'from-orange-500 to-amber-500',
    },
  ]

  return (
    <section id="proces" className="py-20 lg:py-32 bg-gradient-to-b from-background to-white">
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
            De la programare la zâmbet, în <span className="text-primary">4 pași simpli</span>
          </h2>
        </motion.div>

        {/* Process Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line - hidden on mobile */}
            <div className="hidden lg:block absolute top-14 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-green-500 to-orange-500 opacity-20" />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
                  {/* Step number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-display font-bold text-xl shadow-lg">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`bg-gradient-to-br ${step.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-xl text-textPrimary mb-3 text-center">
                    {step.title}
                  </h3>

                  <p className="text-textSecondary text-center leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Message & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-textSecondary mb-6 max-w-2xl mx-auto">
            Prima vizită durează <span className="font-semibold text-textPrimary">45-60 minute</span>.
            Pleci cu toate răspunsurile și un plan clar.
          </p>

          <button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 inline-flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Programează primul pas
          </button>
        </motion.div>
      </div>
    </section>
  )
}
