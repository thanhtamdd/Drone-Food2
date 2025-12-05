"use client";

import { useEffect, useState } from "react";
import { getRestaurants } from "@/lib/api";

export default function AdminRestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getRestaurants();
      setRestaurants(data || []);
    }
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý Nhà hàng</h1>

      <div className="grid grid-cols-3 gap-4">
        {restaurants.map((r: any) => (
          <div key={r.id} className="bg-white p-4 shadow rounded">
            <img
              src={r.image}
              alt={r.name}
              className="w-full h-32 object-cover rounded mb-2"
            />
            <h2 className="text-lg font-semibold">{r.name}</h2>
            <p className="text-gray-600">{r.description}</p>
            <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded">
              Chỉnh sửa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
