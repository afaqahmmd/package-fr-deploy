import { Package } from "lucide-react";

interface EmptyProductCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

export function EmptyProductCard({
  title,
  description = "Products will appear here once available.",
  icon,
}: EmptyProductCardProps) {
  return (
    <div className="min-w-[260px] sm:min-w-[300px] h-[380px] rounded-xl border border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-center px-6">
      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        {icon ?? <Package className="text-gray-400" size={28} />}
      </div>

      <h3 className="text-gray-800 font-semibold mb-1">
        {title}
      </h3>

      {description && (
        <p className="text-sm text-gray-500">
          {description}
        </p>
      )}
    </div>
  );
}
