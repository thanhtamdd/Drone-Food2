"use client";

import { useEffect, useState } from "react";
import { getOrderStatus } from "@/lib/api";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  async function fetchStatus() {
    if (!orderId || !token) return;

    setLoading(true);
    const res = await getOrderStatus(token, orderId);
    setStatus(res);
    setLoading(false);
  }

  // Polling mỗi 3 giây
  useEffect(() => {
    if (!orderId) return;

    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);

    return () => clearInterval(interval);
  }, [orderId]);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Theo dõi đơn hàng</h1>

      {/* Nhập order ID */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <label className="block font-semibold mb-1">Nhập mã đơn hàng:</label>
        <input
          type="text"
          placeholder="VD: ORD123"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="border rounded px-3 py-2 w-full"
        />

        <button
          onClick={fetchStatus}
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Kiểm tra
        </button>
      </div>

      {/* Kết quả */}
      {loading && <p>Đang tải trạng thái...</p>}

      {status && (
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-3">Trạng thái hiện tại</h2>

          <p className="text-gray-700">
            <strong>Mã đơn:</strong> {orderId}
          </p>

          <p className="text-gray-700 mt-2">
            <strong>Trạng thái:</strong>{" "}
            <span className="text-blue-600 font-semibold">
              {status.status || "Không rõ"}
            </span>
          </p>

          {/* Progress Text */}
          <div className="mt-4">
            <h3 className="font-semibold text-gray-700 mb-2">Tiến trình:</h3>
            <ul className="list-disc pl-6 text-gray-700">
              <li
                className={
                  status.status === "pending" ||
                  status.status === "preparing" ||
                  status.status === "delivering" ||
                  status.status === "completed"
                    ? "text-green-600 font-semibold"
                    : ""
                }
              >
                Đơn hàng đã tạo
              </li>
              <li
                className={
                  status.status === "preparing" ||
                  status.status === "delivering" ||
                  status.status === "completed"
                    ? "text-green-600 font-semibold"
                    : ""
                }
              >
                Nhà hàng đang chuẩn bị
              </li>
              <li
                className={
                  status.status === "delivering" ||
                  status.status === "completed"
                    ? "text-green-600 font-semibold"
                    : ""
                }
              >
                Drone đang giao
              </li>
              <li
                className={
                  status.status === "completed"
                    ? "text-green-600 font-semibold"
                    : ""
                }
              >
                Giao hàng thành công
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
