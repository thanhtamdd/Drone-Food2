"use client";

import { useEffect, useState } from "react";
import { getCart, checkoutCart } from "@/lib/api";

export default function CartPage() {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);

    if (!storedToken) {
      setLoading(false);
      return;
    }

    getCart(storedToken).then((data) => {
      setCart(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="p-5">Đang tải giỏ hàng...</p>;

  if (!token) {
    return (
      <div className="p-6 text-center">
        <p className="text-lg font-semibold mb-3">Bạn chưa đăng nhập!</p>
        <a
          href="/login"
          className="text-blue-600 underline font-medium"
        >
          → Đăng nhập ngay
        </a>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="p-6 text-center">
        <p className="text-lg font-semibold">Giỏ hàng trống</p>
        <a href="/" className="text-blue-500 underline mt-2 inline-block">
          ← Tiếp tục mua hàng
        </a>
      </div>
    );
  }

  const handleCheckout = async () => {
    if (!token) return;
    setCheckingOut(true);

    const res = await checkoutCart(token);

    alert(res.message || "Thanh toán thành công!");

    setCheckingOut(false);
  };

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-5">Giỏ hàng</h1>

      {/* ITEM LIST */}
      <div className="space-y-4">
        {cart.items.map((item: any) => (
          <div
            key={item.itemId}
            className="flex items-center border p-3 rounded-lg shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 rounded object-cover border"
            />

            <div className="ml-4 flex-1">
              <p className="font-semibold text-lg">{item.name}</p>
              <p className="text-red-500 font-bold">
                {item.price.toLocaleString()}₫
              </p>
              <p className="text-gray-600">Số lượng: {item.quantity}</p>
            </div>

            <div className="text-right font-semibold text-red-600">
              {(item.price * item.quantity).toLocaleString()}₫
            </div>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="mt-6 p-4 border rounded-lg shadow-sm bg-gray-50">
        <div className="flex justify-between text-lg font-semibold">
          <span>Tổng tiền:</span>
          <span className="text-red-600">
            {cart.total.toLocaleString()}₫
          </span>
        </div>
      </div>

      {/* CHECKOUT BUTTON */}
      <button
        onClick={handleCheckout}
        disabled={checkingOut}
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
      >
        {checkingOut ? "Đang xử lý..." : "Thanh toán ngay"}
      </button>
    </div>
  );
}
