"use client";

import { useRouter, usePathname } from "next/navigation";
import { CATEGORIES } from "@/types";

interface CategoryFilterProps {
  activeCategory: string;
}

export default function CategoryFilter({ activeCategory }: CategoryFilterProps) {
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(value: string) {
    const params = new URLSearchParams();
    if (value) params.set("category", value);
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="category-filter" className="text-xs font-medium text-gray-500 whitespace-nowrap">
        Filter by:
      </label>
      <select
        id="category-filter"
        value={activeCategory}
        onChange={(e) => handleChange(e.target.value)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c.charAt(0).toUpperCase() + c.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
