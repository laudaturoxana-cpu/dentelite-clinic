'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Cât durează o consultație?',
      answer: 'Prima consultație durează 45-60 minute. Include evaluare completă, radiografii și discuția despre plan și costuri.',
    },
    {
      question: 'Faceți și urgențe?',
      answer: 'Da. Avem sloturi zilnice pentru urgențe. Sună-ne sau scrie pe WhatsApp și te programăm în aceeași zi dacă e posibil.',
    },
    {
      question: 'Mi-e foarte teamă de dentist. Mă puteți ajuta?',
      answer: 'Absolut. Avem protocoale pentru pacienți anxioși, inclusiv sedare conștientă. Multe persoane care „nu puteau" să meargă la dentist acum vin relaxate.',
    },
    {
      question: 'Acceptați asigurare privată de sănătate?',
      answer: 'Da, colaborăm cu majoritatea asigurărilor private din România. Verifică cu noi înainte de programare.',
    },
    {
      question: 'Cât de des ar trebui să vin la control?',
      answer: 'Recomandarea standard e la 6 luni. Pentru unii pacienți, la 3-4 luni. Stabilim împreună ce e potrivit pentru tine.',
    },
    {
      question: 'Puteți lucra și în weekend sau seara?',
      answer: 'Da. Avem program prelungit până la 21:00 în cursul săptămânii și sâmbăta 9:00-14:00.',
    },
    {
      question: 'Cum știu că nu îmi vindeți tratamente de care nu am nevoie?',
      answer: 'Îți arătăm totul pe ecran – radiografii, poze intraorale. Îți explicăm fiecare opțiune și tu decizi. Niciodată nu facem presiune.',
    },
  ]

  return (
    <section id="faq" className="py-20 lg:py-32 bg-gradient-to-b from-background to-white">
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
            Întrebări frecvente <span className="text-primary">(și răspunsuri oneste)</span>
          </h2>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="mb-4"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full bg-white hover:bg-accent/5 rounded-xl p-6 flex items-center justify-between transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span className="font-display font-semibold text-lg text-textPrimary text-left pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-accent/5 rounded-b-xl px-6 pb-6 pt-4 -mt-2">
                      <p className="text-textSecondary leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
