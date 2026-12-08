import type { Metadata, Viewport } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
export const metadata: Metadata = { title: 'DemandBridge | Make demand visible', description: 'A clearer picture of what your customers are asking for.' }
export const viewport: Viewport = { themeColor: '#f4f7f3' }
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en" className="bg-background"><body className={`${dmSans.variable} font-sans antialiased`}>{children}</body></html> }
