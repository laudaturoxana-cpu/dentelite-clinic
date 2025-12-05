'use client'

import { motion } from 'framer-motion'
import { CreditCard, Shield, Users, CheckCircle2 } from 'lucide-react'

export default function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const services = [
    { name: 'Consultație + plan tratament', price: 'GRATUIT' },
    { name: 'Detartraj complet', price: '250 - 350 lei' },
    { name: 'Obturație estetică', price: '200 - 400 lei' },
    { name: 'Albire profesională', price: '800 - 1.500 lei' },
    { name: 'Fațetă ceramică (per dinte)', price: '2.000 - 3.500 lei' },
    { name: 'Aparat Invisalign (complet)', price: '8.000 - 15.000 lei' },
    { name: 'Implant dentar (complet)', price: '3.500 - 5.500 lei' },
    { name: 'Coroană ceramică', price: '1.500 - 2.500 lei' },
  ]

  const packages = [
    {
      icon: Shield,
      title: 'Pachet Prevenție Anual',
      price: '450 lei',
      savings: 'economisești 150 lei',
      includes: [
        '2 consultații complete',
        '2 detartraje profesionale',
        '1 set radiografii digitale',
        'Reminder-e automate pentru programări',
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Users,
      title: 'Pachet Familie',
      price: '800 lei',
      savings: '2 persoane',
      includes: [
        'Tot ce e în pachetul anual',
        'Pentru 2 membri ai familiei',
        'Program prioritar de programare',
        'Reducere 10% la tratamente suplimentare',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
  ]

  const paymentOptions = [
    { icon: CreditCard, text: 'Card bancar' },
    { icon: CreditCard, text: 'Rate prin BRD Finance / TBI' },
    { icon: Shield, text: 'Asigurări private acceptate' },
  ]

  return (
    <section id="preturi" className="py-20 lg:py-32 bg-white">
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
            <span className="text-primary">Prețuri transparente.</span> Fără surprize la final.
          </h2>
        </motion.div>

        {/* Services Pricing Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <div className="bg-gradient-to-br from-accent/10 to-secondary/10 rounded-2xl p-8 shadow-lg">
            <h3 className="font-display font-bold text-2xl text-textPrimary mb-6 text-center">
              Prețuri orientative
            </h3>

            <div className="space-y-3">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex justify-between items-center bg-white rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <span className="text-textPrimary font-medium">{service.name}</span>
                  <span className={`font-bold ${service.price === 'GRATUIT' ? 'text-green-600' : 'text-primary'}`}>
                    {service.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Prevention Packages */}
        <div className="max-w-6xl mx-auto mb-12">
          <h3 className="font-display font-bold text-3xl text-textPrimary mb-8 text-center">
            Pachete Prevenție
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl p-8 border-2 border-primary/20 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Background gradient */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${pkg.color} opacity-5 rounded-full blur-3xl`} />

                <div className="relative z-10">
                  <div className={`bg-gradient-to-br ${pkg.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                    <pkg.icon className="w-7 h-7 text-white" />
                  </div>

                  <h4 className="font-display font-bold text-2xl text-textPrimary mb-2">
                    {pkg.title}
                  </h4>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                    <span className="text-textSecondary ml-2">({pkg.savings})</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.includes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-textPrimary">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={scrollToContact}
                    className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg"
                  >
                    Vreau acest pachet
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Important Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-lg text-textPrimary max-w-3xl mx-auto bg-warm/10 rounded-lg p-6 border-l-4 border-warm">
            <strong>Prețurile finale se stabilesc după consultația inițială gratuită.</strong>
            <br />Fiecare situație e unică.
          </p>
        </motion.div>

        {/* Payment Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h4 className="font-display font-bold text-xl text-textPrimary mb-6">
            Opțiuni de plată
          </h4>

          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {paymentOptions.map((option, index) => (
              <div key={index} className="flex items-center gap-2 bg-accent/10 px-6 py-3 rounded-lg">
                <option.icon className="w-5 h-5 text-primary" />
                <span className="text-textPrimary font-medium">{option.text}</span>
              </div>
            ))}
          </div>

          <button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
          >
            Află prețul exact pentru tine
          </button>
        </motion.div>
      </div>
    </section>
  )
}
