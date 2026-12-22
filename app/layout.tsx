import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// As mesmas do app da escola. Antes o site usava a fonte do aparelho: Georgia no
// computador e no iPhone, outra bem diferente no Android.
const playfair = localFont({
  src: [
    { path: './fonts/playfair-display.woff2', style: 'normal', weight: '400 900' },
    { path: './fonts/playfair-display-italic.woff2', style: 'italic', weight: '400 900' },
  ],
  variable: '--font-playfair',
  adjustFontFallback: 'Times New Roman',
})

const inter = localFont({
  src: './fonts/inter.woff2',
  weight: '100 900',
  variable: '--font-inter',
})

const titulo = 'Pianíssima | Escola de Música em Campo Grande - MS'
const descricao =
  'Aulas individuais de piano, teclado, violão, guitarra, baixo e bateria em Campo Grande - MS, na escola ou online. Para crianças e adultos, do zero ou de volta ao instrumento.'

export const metadata: Metadata = {
  metadataBase: new URL('https://pianissima.com.br'),
  title: titulo,
  description: descricao,
  generator: 'v0.app',
  // Imagem que aparece quando alguém manda o link no WhatsApp
  openGraph: {
    title: titulo,
    description: descricao,
    siteName: 'Pianíssima',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Pianíssima: aqui tem música' }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#292827',
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
