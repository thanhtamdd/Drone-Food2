'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'


export default function OrderDetail() {
const { id } = useParams()
const [order, setOrder] = useState<any>(null)
const [loading, setLoading] = useState(true)


useEffect(() => {
const fetchOrder = async () => {
const res = await fetch(`http://localhost:3000/api/order/${id}`)
const data = await res.json()
setOrder(data)
setLoading(false)
}
fetchOrder()
}, [id])


if (loading) return <div className="p-4">Đang tải chi tiết...</div>
if (!order) return <div className="p-4 text-red-500">Không tìm thấy đơn hàng</div>


return (
<div className="p-6">
<h1 className="text-2xl font-bold mb-4">Chi tiết đơn hàng #{order.code}</h1>


<div className="bg-white p-4 shadow rounded-lg border mb-4">
<div className="mb-2">Trạng thái: {order.status}</div>
<div className="mb-2">Tổng tiền: {order.total}₫</div>
<div className="mb-2">Ngày đặt: {order.createdAt}</div>
</div>


<h2 className="text-xl font-semibold mb-2">Sản phẩm:</h2>
<div className="space-y-3">
{order.items.map((item: any) => (
<div key={item.id} className="p-3 bg-gray-50 shadow rounded-md border">
<div className="font-medium">{item.name}</div>
<div>Số lượng: {item.quantity}</div>
<div>Giá: {item.price}₫</div>
</div>
))}
</div>
</div>
)
}