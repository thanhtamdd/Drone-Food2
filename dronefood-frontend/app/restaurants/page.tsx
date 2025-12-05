"use client";

import { useEffect, useState } from "react";
import { getRestaurants } from "@/lib/api";
import RestaurantCard from "@/components/RestaurantCard";

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);
  
  useEffect(() => {
    async function load() {
      const data = await getRestaurants();
      setRestaurants(data);
    }
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Danh sách nhà hàng</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((r: any) => (
          <RestaurantCard key={r.id} data={r} />
        ))}
      </div>
    </div>
  );
}
