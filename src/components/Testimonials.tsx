'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      text: 'Am amânat 5 ani să merg la dentist. Acum merg la control la fiecare 6 luni și nu mai simt că e o corvoadă. Echipa face diferența.',
      author: 'Maria, 34 ani',
      role: 'Manager Marketing',
      rating: 5,
    },
    {
      text: 'Mi-am făcut Invisalign la 38 de ani. Credeam că e prea târziu. Acum zâmbesc în poze fără să mă gândesc.',
      author: 'Andrei, 38 ani',
      role: 'IT Director',
      rating: 5,
    },
    {
      text: 'Cel mai mult m-a impresionat că mi-au explicat totul. Prețuri clare, opțiuni clare, fără presiune.',
      author: 'Elena, 42 ani',
      role: 'Avocat',
      rating: 5,
    },
    {
      text: 'Am venit pentru o urgență, am plecat cu un plan pentru următorii 2 ani. Prima dată când simt că cineva chiar vrea să îmi păstreze dinții.',
      author: 'Radu, 45 ani',
      role: 'Antreprenor',
      rating: 5,
    },
  ]

  return (
    <section id="testimoniale" className="py-20 lg:py-32 bg-gradient-to-b from-background to-white">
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
            Ce spun pacienții care au{' '}
            <span className="text-primary">trecut pragul clinicii</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-warm text-warm" />
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-textPrimary leading-relaxed mb-6 text-lg relative z-10">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-display font-bold">
                    {testimonial.author.split(',')[0].split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-textPrimary">{testimonial.author}</p>
                  <p className="text-sm text-textSecondary">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-lg">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-warm text-warm" />
              ))}
            </div>
            <div className="border-l border-gray-300 pl-4">
              <p className="font-display font-bold text-2xl text-textPrimary">4.9</p>
              <p className="text-xs text-textSecondary">din 5 pe Google</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
