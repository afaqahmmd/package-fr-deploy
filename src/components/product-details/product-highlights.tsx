import { Highlight } from "@/src/types/products";

interface ProductHighlightsProps {
  highlights: Highlight[];
}

export function ProductHighlights({ highlights }: ProductHighlightsProps) {
  // Guard against undefined or empty highlights
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Highlights</h3>
      <ul className="space-y-2">
        {highlights.map((highlight, index) => (
          <li key={index} className="flex gap-3 text-sm text-gray-700">
            <span className="text-teal-500 font-bold">•</span>
            <span>{highlight.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
