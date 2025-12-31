"use client";

import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
  review: string;
  rating: number;
  customerName: string;
  createdAt?: string;
}

export function ReviewCard({
  review,
  rating,
  customerName,
  createdAt,
}: ReviewCardProps) {
  // Format date to readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return "Today";
    } else if (diffDays === 1) {
      return "Yesterday";
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `${months} month${months > 1 ? "s" : ""} ago`;
    } else {
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    }
  };

  // Render stars based on rating (supports decimal ratings)
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        // Full star
        stars.push(
          <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        // Half star
        stars.push(
          <div key={i} className="relative">
            <Star size={18} className="text-gray-300" />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star size={18} className="fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        );
      } else {
        // Empty star
        stars.push(<Star key={i} size={18} className="text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <div className="shrink-0 w-full flex flex-col items-center sm:w-80 bg-white rounded-xl hover:shadow-md shadow-none transition-shadow   p-4">
      {/* Quote Icon */}
      <div className="mb-4 self-start">
        <Quote
          size={24}
          color="#CCE7FF"
          fill="#CCE7FF"
          className="opacity-50 transform -scale-x-100"
        />
      </div>

      {/* Review Text */}
    <p className="text-[#01080E] text-[18px] mb-2 line-clamp-3 font-medium">
        {review}
      </p>

      {/* Rating Stars */}
      <div className="flex gap-1 mb-2">
        {renderStars()}
      </div>

      {/* Customer Name */}
      <p className="text-[#596773] text-[16px] font-normal">{customerName}</p>
      <div className="self-end">
        <Quote
          size={24}
          color="#CCE7FF"
          fill="#CCE7FF"
          className="opacity-50 "
        />
      </div>
    </div>
  );
}
