import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'DroneFood',
  description: 'Food delivery with drones',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen flex flex-col">
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <Link href="/" className="font-bold text-xl">DroneFood</Link>
          <nav>
            <Link href="/restaurants" className="mx-2">Nhà hàng</Link>
            <Link href="/cart" className="mx-2">Giỏ hàng</Link>
            <Link href="/profile" className="mx-2">Profile</Link>
          </nav>
        </header>
        <main className="flex-1 p-4">{children}</main>
        <footer className="bg-white text-center p-4 mt-auto shadow">
          © 2025 DroneFood
        </footer>
      </body>
    </html>
  )
}
