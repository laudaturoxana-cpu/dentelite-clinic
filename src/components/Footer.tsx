'use client'

import { Facebook, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-textPrimary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Despre DentElite</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Clinică stomatologică premium în București. Tehnologie avansată, focus pe prevenție, echipă dedicată.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Linkuri rapide</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('servicii')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Servicii
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('preturi')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Prețuri
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('tehnologie')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Tehnologie
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('blog')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Politica de confidențialitate
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Termeni și condiții
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Politica cookies
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  ANSVSA
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Str. Exemplu nr. 10</li>
              <li>Sector 1, București</li>
              <li className="pt-2">
                <a href="tel:0750401966" className="hover:text-white transition-colors">
                  Tel: 0750 401 966
                </a>
              </li>
              <li>
                <a href="mailto:contact@dentelite.ro" className="hover:text-white transition-colors">
                  contact@dentelite.ro
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Roxana CTA in Footer */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="text-center">
            <p className="text-gray-300 mb-3">
              Site creat de <strong className="text-white">Roxana Lăudatu</strong> · Do Marketing & Apps
            </p>
            <p className="text-gray-300 mb-4">
              Vrei un site similar pentru clinica ta?
            </p>
            <a
              href="https://calendly.com/laudatu-roxana/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-warm hover:bg-warm/90 text-textPrimary px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg"
            >
              Consultanță gratuită
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
          <p>© {currentYear} DentElite Clinic. Toate drepturile rezervate.</p>
          <p className="mt-2">Acest site este un template demonstrativ.</p>
        </div>
      </div>
    </footer>
  )
}
