interface Props {
  data: {
    id: string;
    name: string;
    image: string;
    description: string;
  };
}

export default function RestaurantCard({ data }: Props) {
  return (
    <div className="border rounded shadow p-4 flex flex-col">
      <img src={data.image} alt={data.name} className="w-full h-40 object-cover rounded mb-2" />
      <h2 className="font-bold text-lg">{data.name}</h2>
      <p className="text-gray-600">{data.description}</p>
      <a href={`/menu/${data.id}`} className="mt-2 text-blue-500 hover:underline">Xem Menu</a>
    </div>
  );
}
