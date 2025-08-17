import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ThemeProvider } from 'next-themes'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Sudarshan | Full Stack Developer Portfolio',
  description: 'Dynamic, real-time full stack portfolio by Sudarshan Pujari using MERN, Next.js, and Payload CMS.',
  keywords: ['Next.js', 'Full Stack', 'Portfolio', 'MERN', 'Payload CMS', 'Sudarshan'],
  authors: [{ name: 'Sudarshan Pujari', url: 'https://yourdomain.com' }],
  openGraph: {
    title: 'Sudarshan | Full Stack Developer',
    description: 'Dynamic real-time full stack portfolio using modern tech stack',
    url: 'https://yourdomain.com',
    siteName: 'Sudarshan Portfolio',
    images: [
      {
        url: 'https://yourdomain.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="min-h-screen px-4 py-8">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
