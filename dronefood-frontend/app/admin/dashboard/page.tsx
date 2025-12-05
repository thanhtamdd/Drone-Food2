"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [admin, setAdmin] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) return;

    setAdmin("Admin Token Loaded");
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold">Tổng số nhà hàng</h2>
          <p className="text-3xl mt-2">--</p>
        </div>

        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold">Tổng đơn hàng</h2>
          <p className="text-3xl mt-2">--</p>
        </div>

        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold">Doanh thu</h2>
          <p className="text-3xl mt-2">--</p>
        </div>
      </div>
    </div>
  );
}
