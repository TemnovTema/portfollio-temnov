export {metadata} from '@/lib/layout-config'
import {geistMono, suisseIntl} from '@/lib/layout-config'
import '@/app/globals.css'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${suisseIntl.variable} ${geistMono.variable} bg-[#000] text-white font-sans antialiased`}>
        {children}

      </body>
    </html>
  )
}
