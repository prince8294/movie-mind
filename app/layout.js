import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar.jsx'

export const metadata = {
  title: 'Movie Mind',
  description: 'Discover amazing movies and trailers',
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/favicon.ico',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: '/favicon.ico',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
}

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.className} min-h-screen bg-black text-gray-200`}>
        <Navbar />
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}