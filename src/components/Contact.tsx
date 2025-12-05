'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, MessageCircle, Mail, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-to-b from-background to-white">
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
            Gata să programezi? <span className="text-primary">Sau doar ai întrebări?</span>
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="space-y-4">
                <div>
                  <label className="block text-textPrimary font-semibold mb-2">
                    Nume complet *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                    placeholder="Cum te cheamă?"
                  />
                </div>

                <div>
                  <label className="block text-textPrimary font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                    placeholder="email@exemplu.ro"
                  />
                </div>

                <div>
                  <label className="block text-textPrimary font-semibold mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                    placeholder="07XX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-textPrimary font-semibold mb-2">
                    Serviciu dorit *
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">Alege un serviciu</option>
                    <option value="consultatie">Consultație generală</option>
                    <option value="estetica">Estetică dentară</option>
                    <option value="ortodontie">Ortodonție</option>
                    <option value="implant">Implant dentar</option>
                    <option value="urgenta">Urgență</option>
                    <option value="altele">Altele</option>
                  </select>
                </div>

                <div>
                  <label className="block text-textPrimary font-semibold mb-2">
                    Preferință program *
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">Alege intervalul dorit</option>
                    <option value="dimineata">Dimineață (9:00-12:00)</option>
                    <option value="dupa-amiaza">După-amiază (12:00-17:00)</option>
                    <option value="seara">Seara (17:00-21:00)</option>
                    <option value="weekend">Weekend (sâmbătă 9:00-14:00)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-textPrimary font-semibold mb-2">
                    Mesaj (opțional)
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors resize-none"
                    placeholder="Spune-ne mai multe despre ce ai nevoie..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl"
                >
                  Trimite cererea de programare
                </button>
              </div>

              <p className="text-sm text-textSecondary mt-4 text-center">
                Îți răspundem în maxim 2 ore în timpul programului. Sau scrie-ne direct pe WhatsApp pentru răspuns instant.
              </p>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-textPrimary mb-1">Adresă</h4>
                  <p className="text-textSecondary">Str. Exemplu nr. 10, Sector 1, București</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-textPrimary mb-1">Telefon</h4>
                  <a href="tel:0750401966" className="text-textSecondary hover:text-primary transition-colors">
                    0750 401 966
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-whatsapp to-green-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-textPrimary mb-1">WhatsApp</h4>
                  <a
                    href="https://wa.me/40750401966?text=Bună!%20Vreau%20să%20programez%20o%20consultație%20la%20DentElite%20Clinic."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-textSecondary hover:text-whatsapp transition-colors"
                  >
                    0750 401 966 (răspundem în 30 min)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-textPrimary mb-1">Email</h4>
                  <a href="mailto:contact@dentelite.ro" className="text-textSecondary hover:text-primary transition-colors">
                    contact@dentelite.ro
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-textPrimary mb-2">Program</h4>
                  <div className="text-textSecondary space-y-1 text-sm">
                    <p><strong>Luni-Vineri:</strong> 9:00 - 21:00</p>
                    <p><strong>Sâmbătă:</strong> 9:00 - 14:00</p>
                    <p><strong>Duminică:</strong> Închis</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps placeholder */}
            <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
              <p className="text-textSecondary">Google Maps embed aici</p>
            </div>
          </motion.div>
        </div>

        {/* Roxana CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-warm/10 to-secondary/10 rounded-2xl p-8 lg:p-12 border-2 border-warm/30">
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-textPrimary mb-4 text-center">
              Ești medic sau ai o clinică și vrei un site ca acesta?
            </h3>
            <p className="text-lg text-textSecondary mb-6 text-center">
              Poate chiar pe acesta, personalizat pentru brandul tău?
            </p>

            <div className="flex justify-center">
              <a
                href="https://calendly.com/laudatu-roxana/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <button className="bg-textPrimary hover:bg-textSecondary text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
                  Programează consultanță gratuită cu Roxana Lăudatu
                </button>
              </a>
            </div>

            <p className="text-center text-textSecondary mt-4">
              Consultanță 1:1 · 30 minute · Gratuit · Fără obligații
            </p>

            <p className="text-xs text-textSecondary text-center mt-4 italic">
              Acest serviciu este pentru crearea de website-uri, nu pentru programări medicale.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
