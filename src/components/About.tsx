'use client'

import { motion } from 'framer-motion'
import { Award, Heart, Clock, DollarSign } from 'lucide-react'

export default function About() {
  const team = [
    {
      name: 'Dr. Elena Popescu',
      title: 'Medic primar stomatolog',
      specialty: 'Estetică dentară & Implantologie',
      quote: 'Cred că fiecare pacient merită să înțeleagă ce i se întâmplă în gură.',
    },
    {
      name: 'Dr. Andrei Ionescu',
      title: 'Medic specialist ortodont',
      specialty: 'Ortodonție & Invisalign',
      quote: 'Zâmbetul perfect e rezultatul colaborării dintre medic și pacient.',
    },
    {
      name: 'Dr. Maria Dumitrescu',
      title: 'Medic primar stomatolog',
      specialty: 'Endodonție & Tratamente complexe',
      quote: 'Salvarea dinților naturali e mereu prioritatea numărul unu.',
    },
    {
      name: 'Dr. Cristina Radu',
      title: 'Medic specialist pedodont',
      specialty: 'Stomatologie pediatrică',
      quote: 'Copiii mei pleacă zâmbind și așteptând următoarea vizită.',
    },
  ]

  const values = [
    {
      icon: DollarSign,
      title: 'Transparență totală în prețuri',
      description: 'Știi exact ce plătești înainte să începi',
    },
    {
      icon: Clock,
      title: 'Punctualitate – respectăm programările',
      description: 'Timpul tău e prețios. Nu te facem să aștepți',
    },
    {
      icon: Heart,
      title: 'Explicăm tot, decidem împreună',
      description: 'Tu ești șeful. Noi suntem ghidul tău',
    },
    {
      icon: Award,
      title: 'Tehnologie, nu durere',
      description: 'Investim în echipamente pentru confortul tău',
    },
  ]

  return (
    <section id="echipa" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-textPrimary mb-6">
            Suntem medicii la care <span className="text-primary">mergi fără să amâni</span>
          </h2>
          <p className="text-lg text-textSecondary max-w-3xl mx-auto leading-relaxed">
            DentElite Clinic a fost creată pentru oameni ocupați care vor calitate fără compromisuri.
            Echipă cu peste 40 de ani experiență combinată, formată în România și în străinătate,
            dedicată să îți facă vizita la dentist o experiență normală – nu o corvoadă.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-20">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-accent/10 to-secondary/10 rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Avatar placeholder */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-display font-bold text-2xl">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-textPrimary text-center mb-1">
                {member.name}
              </h3>

              <p className="text-sm text-textSecondary text-center mb-2">
                {member.title}
              </p>

              <p className="text-xs text-primary font-semibold text-center mb-4">
                {member.specialty}
              </p>

              <p className="text-sm text-textPrimary italic text-center leading-relaxed">
                „{member.quote}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <h3 className="font-display font-bold text-2xl lg:text-3xl text-textPrimary text-center mb-10">
            Valorile noastre
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-primary to-secondary w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-display font-semibold text-textPrimary mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-textSecondary">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
