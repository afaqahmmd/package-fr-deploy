"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface Category {
  id: string;
  name: string;
  count?: number;
  subcategories?: Category[];
}

interface CategorySidebarProps {
  categories: Category[];
  selectedCategories: string[];
  onCategoryChange: (categoryId: string) => void;
}

export function CategorySidebar({
  categories,
  selectedCategories,
  onCategoryChange,
}: CategorySidebarProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    categories[0]?.id || "",
  ]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const renderCategory = (category: Category, level = 0) => {
    const isExpanded = expandedCategories.includes(category.id);
    const hasSubcategories =
      category.subcategories && category.subcategories.length > 0;
    const isSelected = selectedCategories.includes(category.id);

    return (
      <div key={category.id} className="mb-1">
        <div
          className={`flex items-center justify-between py-1 rounded-md hover:bg-muted/50 cursor-pointer transition-colors ${
            level > 0 ? "ml-4" : ""
          }`}
          onClick={() => hasSubcategories && toggleCategory(category.id)}
        >
          <div className="flex items-center gap-2 flex-1">
            <Checkbox
              id={category.id}
              checked={isSelected}
              onCheckedChange={() => {
                console.log("Checkbox changed for category:", category.id, category.name);
                onCategoryChange(category.id);
              }}
              onClick={(e) => e.stopPropagation()}
              className="text-teal-500 shadow-none"
            />
            <Label
              htmlFor={category.id}
              className="text-sm font-medium cursor-pointer flex-1"
              onClick={(e) => {
                e.stopPropagation();
                onCategoryChange(category.id);
              }}
            >
              {category.name}
            </Label>
            {/* {category.count !== undefined && (
              <span className="text-xs text-muted-foreground">
                ({category.count})
              </span>
            )} */}
          </div>
          {hasSubcategories && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={(e) => {
                e.stopPropagation();
                toggleCategory(category.id);
              }}
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
        {hasSubcategories && isExpanded && (
          <div className="mt-1">
            {category.subcategories!.map((sub) =>
              renderCategory(sub, level + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-1">
      <h3 className="font-semibold text-lg mb-4">Categories</h3>
      <div className="space-y-1">
        {categories.map((category) => renderCategory(category))}
      </div>
    </div>
  );
}
