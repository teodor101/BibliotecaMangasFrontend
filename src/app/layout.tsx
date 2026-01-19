import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Biblioteca de Mangas',
  description: 'Descubre y lee tus mangas favoritos',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}

