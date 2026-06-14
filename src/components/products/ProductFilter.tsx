"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { cn } from "@/lib/utils";
import type { CategoryLean } from "@/types";

interface ProductFilterProps {
  categories: CategoryLean[];
  activeCategory?: string;
}

export default function ProductFilter({ categories, activeCategory }: ProductFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleCategory = useCallback(
    (slug: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (slug === "all") {
        params.delete("category");
      } else {
        params.set("category", slug);
      }
      params.delete("page");
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        onClick={() => handleCategory("all")}
        className={cn(
          "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150",
          !activeCategory
            ? "bg-charcoal text-ivory-50"
            : "bg-white border border-stone-200 text-stone-600 hover:border-stone-400 hover:text-charcoal"
        )}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat._id as string}
          onClick={() => handleCategory(cat.slug)}
          className={cn(
            "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150",
            activeCategory === cat.slug
              ? "bg-charcoal text-ivory-50"
              : "bg-white border border-stone-200 text-stone-600 hover:border-stone-400 hover:text-charcoal"
          )}
        >
          <span className="w-4 h-4 flex items-center justify-center overflow-hidden rounded-sm shrink-0">
            {cat.image?.url ? (
              <img
                src={cat.image.url}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
            ) : (
              cat.icon || "📦"
            )}
          </span>
          {cat.name}
        </button>
      ))}
    </div>
  );
}
