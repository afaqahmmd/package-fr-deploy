interface StoreInfoProps {
  type: string;
  stock: number;
}

export function StoreInfo({ type, stock }: StoreInfoProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Store Information
      </h3>
      <ul className="space-y-2">
        <li className="flex gap-2 text-sm text-gray-700">
          <span className="font-medium">Type:</span>
          <span>{type}</span>
        </li>
        <li className="flex gap-2 text-sm text-gray-700">
          <span className="font-medium">Stock:</span>
          <span>{stock} items Left</span>
        </li>
      </ul>
    </div>
  );
}
