import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold">DroneFood</Link>
      <nav className="space-x-4">
        <Link href="/restaurants" className="hover:text-blue-500">Nhà hàng</Link>
        <Link href="/cart" className="hover:text-blue-500">Giỏ hàng</Link>
        <Link href="/profile" className="hover:text-blue-500">Profile</Link>
      </nav>
    </header>
  );
}
