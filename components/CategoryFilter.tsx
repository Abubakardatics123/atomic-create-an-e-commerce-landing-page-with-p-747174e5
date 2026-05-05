"use client";

import { categories } from "@/lib/data";

interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
  counts: Record<string, number>;
}

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={
            "flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 " +
            (active === cat
              ? "bg-orange-500 text-white shadow-md shadow-orange-200"
              : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-500")
          }
        >
          {cat}
          <span
            className={
              "text-xs px-1.5 py-0.5 rounded-full font-bold " +
              (active === cat
                ? "bg-white/20 text-white"
                : "bg-gray-100 text-gray-500")
            }
          >
            {counts[cat] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
}
