import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: 'CyberClean — System Optimization, Redefined',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  description: 'Công cụ dọn dẹp & tối ưu hiệu năng thế hệ mới cho Windows & Linux. Giao diện cyberpunk, quét bảo mật AI-powered, Game Mode thông minh. Không thu thập dữ liệu. Mã nguồn mở.',
  keywords: ['system cleaner', 'performance optimizer', 'windows cleaner', 'linux cleaner', 'disk cleanup', 'security scanner', 'game mode', 'ram optimizer'],
  authors: [{ name: 'vuphitung', url: 'https://github.com/vuphitung' }],
  openGraph: {
    title: 'CyberClean — System Optimization, Redefined',
    description: 'Smart System Cleaner & Performance Optimizer for Windows & Linux',
    type: 'website',
    locale: 'vi_VN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CyberClean — System Optimization, Redefined',
    description: 'Smart System Cleaner & Performance Optimizer for Windows & Linux',
  },
}

export const viewport: Viewport = {
  themeColor: '#00c8e0',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
