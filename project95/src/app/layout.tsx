import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Dev Portfolio',
  description: 'Developer Portfolio in Next.js 15 with Tailwind',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <header className="bg-white shadow p-4 sticky top-0 z-10">
          <nav className="container mx-auto flex gap-6 text-blue-600 text-lg font-semibold">
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="container mx-auto py-10 px-4">{children}</main>
        <footer className="text-center py-6 text-sm text-gray-500 border-t mt-10">
          © 2025 Dev Portfolio. Built with ❤️ in Next.js
        </footer>
      </body>
    </html>
  )
}
