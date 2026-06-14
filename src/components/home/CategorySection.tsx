import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CategoryLean } from "@/types";

interface CategorySectionProps {
  categories: CategoryLean[];
}

const defaultCategories = [
  { slug: "disposable-glasses", name: "Disposable Glasses", icon: "🥃" },
  { slug: "disposable-cups", name: "Disposable Cups", icon: "☕" },
  { slug: "disposable-plates", name: "Disposable Plates", icon: "🍽️" },
  { slug: "disposable-spoons", name: "Disposable Spoons", icon: "🥄" },
  { slug: "disposable-straws", name: "Disposable Straws", icon: "🧋" },
  { slug: "food-packaging", name: "Food Packaging", icon: "📦" },
  { slug: "custom-products", name: "Custom Products", icon: "✨" },
];

export default function CategorySection({ categories }: CategorySectionProps) {
  const items =
    categories.length > 0
      ? categories
      : (defaultCategories.map((c, i) => ({
          ...c,
          _id: String(i),
          description: "",
          sortOrder: i,
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })) as CategoryLean[]);

  return (
    <section className="section-padding bg-ivory-50">
      <div className="container-site">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-warm-accent text-sm font-medium tracking-wide uppercase mb-2">
              Our Range
            </p>
            <h2 className="heading-display text-3xl sm:text-4xl text-charcoal">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-2 text-sm text-stone-500 hover:text-charcoal transition-colors font-medium group"
          >
            All Products
            <ArrowRight
              size={14}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Grid on desktop, horizontal scroll/swiper on mobile */}
        <div className="flex overflow-x-auto pb-4 gap-4 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 sm:pb-0 sm:overflow-visible">
          {items.map((cat, i) => (
            <Link
              key={cat._id as string}
              href={`/categories/${cat.slug}`}
              className={cn(
                "group relative flex flex-col items-center gap-3 p-5 rounded-2xl border border-stone-200",
                "bg-white hover:bg-stone-50 hover:border-stone-300",
                "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-warm",
                "min-w-[130px] max-w-[150px] flex-shrink-0 snap-start sm:min-w-0 sm:max-w-none sm:flex-shrink",
                i === 6 && "sm:col-span-3 lg:col-span-1 xl:col-span-1"
              )}
            >
              <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center overflow-hidden shrink-0">
                {cat.image?.url ? (
                  <img
                    src={cat.image.url}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-2xl">{cat.icon || "📦"}</span>
                )}
              </div>
              <span className="text-center text-sm font-medium text-charcoal leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile All Products link */}
        <div className="flex justify-center mt-6 sm:hidden">
          <Link href="/products" className="btn-outline text-sm">
            View All Products
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
