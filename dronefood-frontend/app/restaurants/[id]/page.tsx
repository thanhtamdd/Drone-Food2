"use client";

import { useEffect, useState } from "react";
import { getMenu, addToCart } from "@/lib/api";
import FoodItem from "@/components/FoodItem";

export default function RestaurantDetail({ params }: { params: { id: string } }) {
  const { id } = params;

  const [restaurant, setRestaurant] = useState<any>(null);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getMenu(id);
      setRestaurant(data.restaurant);
      setMenu(data.menu || []);
    }
    load();
  }, [id]);

  const handleAddToCart = async (itemId: string) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Bạn cần đăng nhập!");
      return;
    }

    const res = await addToCart(token, itemId, 1);

    if (res.error) return alert(res.error);

    alert("Đã thêm vào giỏ!");
  };

  if (!restaurant) return <p className="p-6">Đang tải...</p>;

  return (
    <div className="p-6">
      {/* INFO RESTAURANT */}
      <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
      <p className="text-gray-600 mb-6">{restaurant.description}</p>

      {/* MENU */}
      <h2 className="text-xl font-bold mb-4">Thực đơn</h2>

     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {menu.map((item: any) => (
    <div key={item.id} className="flex flex-col gap-2">
      
      <FoodItem 
        data={item} 
        onAdd={() => handleAddToCart(item.id)} 
      />

    </div>
  ))}
</div>

    </div>
  );
}
