export const metadata = {
  title: 'Storefront Onboarding Demo',
  description: 'MVP en 5 minutos — Storefront by Datanest',
}

import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
