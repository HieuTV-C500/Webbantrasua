import './globals.css'
import { Inter } from 'next/font/google'
import { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Trà Sữa Cao Cấp - Premium Milk Tea',
  description: 'Trải nghiệm hương vị trà sữa cao cấp với nguyên liệu chất lượng hàng đầu',
  keywords: 'tra sua, milk tea, trà sữa cao cấp, đồ uống',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>{children}</body>
    </html>
  )
}