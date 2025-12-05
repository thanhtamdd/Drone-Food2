"use client"
import { useEffect, useRef } from "react";

interface Props {
  latitude: number;
  longitude: number;
}

export default function DroneMap({ latitude, longitude }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mapRef.current) {
      // Placeholder cho bản đồ: có thể thay bằng Google Maps / Leaflet / Mapbox
      mapRef.current.innerHTML = `Drone hiện tại: Lat ${latitude}, Lng ${longitude}`;
    }
  }, [latitude, longitude]);

  return (
    <div ref={mapRef} className="w-full h-64 border rounded flex items-center justify-center text-gray-700 bg-gray-100">
      Đang tải bản đồ...
    </div>
  );
}
