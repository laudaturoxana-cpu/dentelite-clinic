'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'

export default function Blog() {
  const articles = [
    {
      title: 'De ce te dor gingiile când te speli pe dinți (și ce să faci)',
      description: 'Sângerarea gingivală nu e normală. Află cauzele și soluțiile simple.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Albire la dentist vs. kit de acasă: diferențe reale',
      description: 'Ce funcționează, ce nu, și ce riscuri nu îți spune nimeni.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Ghid complet Invisalign: întrebări și răspunsuri oneste',
      description: 'Tot ce trebuie să știi înainte să începi tratamentul ortodontic invizibil.',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section id="blog" className="py-20 lg:py-32 bg-white">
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
            Învață să îți <span className="text-primary">îngrijești zâmbetul</span>
          </h2>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-12">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              {/* Image placeholder with gradient */}
              <div className={`h-48 bg-gradient-to-br ${article.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
              </div>

              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-textPrimary mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>

                <p className="text-textSecondary mb-4 leading-relaxed">
                  {article.description}
                </p>

                <button className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all duration-300">
                  Citește articolul
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl p-8">
            <div className="bg-gradient-to-br from-primary to-secondary w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-white" />
            </div>

            <h3 className="font-display font-bold text-2xl text-textPrimary mb-3">
              Vrei să primești sfaturi de îngrijire dentară pe email?
            </h3>

            <p className="text-textSecondary mb-6">
              Primești lunar cele mai utile articole și sfaturi pentru un zâmbet sănătos.
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg whitespace-nowrap"
              >
                Abonează-mă
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
