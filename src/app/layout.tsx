import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'DentElite Clinic - Stomatologie Premium & Preventivă | Zâmbetul tău, investiția noastră',
  description: 'Clinică stomatologică premium în București. Focus pe prevenție și estetică dentară. Tehnologie avansată, echipă dedicată, prețuri transparente. Programează o consultație gratuită.',
  keywords: 'clinică stomatologică București, dentist București, implant dentar, Invisalign, albire dentară, stomatologie preventivă, estetică dentară',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
