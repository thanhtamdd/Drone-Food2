interface Props {
  data: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  onAdd: () => void;
}

export default function FoodItem({ data, onAdd }: Props) {
  return (
    <div className="border rounded shadow p-4 flex flex-col">
      <img src={data.image} alt={data.name} className="w-full h-32 object-cover rounded mb-2" />
      <h3 className="font-bold">{data.name}</h3>
      <p className="text-gray-600">{data.price} ₫</p>
      <button onClick={onAdd} className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
        Thêm vào giỏ
      </button>
    </div>
  );
}
