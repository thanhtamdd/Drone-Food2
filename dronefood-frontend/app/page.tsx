import Link from 'next/link'

export default function Home() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold mb-4">Chào mừng đến với DroneFood</h1>
      <p className="mb-6 text-lg">Đặt món ăn yêu thích và nhận giao hàng bằng drone!</p>
      <Link href="/restaurants" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">
        Xem Nhà Hàng
      </Link>
    </div>
  )
}
