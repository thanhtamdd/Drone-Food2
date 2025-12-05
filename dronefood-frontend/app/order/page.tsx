'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'


export default function OrderPage() {
const [orders, setOrders] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')


useEffect(() => {
const fetchOrders = async () => {
try {
const res = await fetch('http://localhost:3000/api/order')
const data = await res.json()
setOrders(data)
} catch (e) {
setError('Không thể tải danh sách đơn hàng')
} finally {
setLoading(false)
}
}
fetchOrders()
}, [])


if (loading) return <div className="p-4">Đang tải đơn hàng...</div>
if (error) return <div className="text-red-500 p-4">{error}</div>


return (
<div className="p-6">
<h1 className="text-2xl font-bold mb-4">Danh sách đơn hàng</h1>


<div className="space-y-4">
{orders.map((order: any) => (
<Link key={order.id} href={`/order/${order.id}`}
className="block p-4 bg-white shadow rounded-lg border hover:bg-gray-50">
<div className="font-medium">Mã đơn: {order.code}</div>
<div>Tổng tiền: {order.total}₫</div>
<div className="text-sm text-gray-500">Trạng thái: {order.status}</div>
</Link>
))}
</div>
</div>
)
}