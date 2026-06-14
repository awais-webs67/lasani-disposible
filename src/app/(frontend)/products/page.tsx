import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getProducts } from "@/app/actions/products";
import { getCategories } from "@/app/actions/categories";
import { getSiteSettings } from "@/app/actions/settings";
import ProductCard from "@/components/products/ProductCard";
import ProductFilter from "@/components/products/ProductFilter";
import EmptyState from "@/components/ui/EmptyState";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our complete range of premium disposable products.",
};

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{
    category?: string;
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = parseInt(params.page || "1");
  const categorySlug = params.category;

  const [categories, settings] = await Promise.all([
    getCategories(true),
    getSiteSettings(),
  ]);

  let categoryId: string | undefined;
  if (categorySlug) {
    const cat = categories.find((c) => c.slug === categorySlug);
    categoryId = cat?._id as string;
  }

  const { items: products, total, totalPages } = await getProducts({
    category: categoryId,
    page: currentPage,
    pageSize: 12,
    status: "active",
  });

  const activeCategory = categories.find((c) => c.slug === categorySlug);

  return (
    <div className="pt-24 pb-20">
      <div className="container-site">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="heading-display text-4xl text-charcoal mb-2">
            {activeCategory ? activeCategory.name : "All Products"}
          </h1>
          <p className="text-stone-500">
            {total} product{total !== 1 ? "s" : ""} available
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 overflow-x-auto -mx-4 px-4 pb-2">
          <Suspense fallback={<div className="h-10" />}>
            <ProductFilter categories={categories} activeCategory={categorySlug} />
          </Suspense>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id as string} product={product} settings={settings} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                {currentPage > 1 && (
                  <Link
                    href={`/products?${categorySlug ? `category=${categorySlug}&` : ""}page=${currentPage - 1}`}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-stone-200 text-sm font-medium text-stone-600 hover:border-stone-400 hover:text-charcoal transition-colors"
                  >
                    <ChevronLeft size={15} />
                    Previous
                  </Link>
                )}
                <span className="px-4 py-2 text-sm text-stone-500">
                  Page {currentPage} of {totalPages}
                </span>
                {currentPage < totalPages && (
                  <Link
                    href={`/products?${categorySlug ? `category=${categorySlug}&` : ""}page=${currentPage + 1}`}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-stone-200 text-sm font-medium text-stone-600 hover:border-stone-400 hover:text-charcoal transition-colors"
                  >
                    Next
                    <ChevronRight size={15} />
                  </Link>
                )}
              </div>
            )}
          </>
        ) : (
          <EmptyState
            title="No products found"
            description="Try a different category or check back later."
          />
        )}
      </div>
    </div>
  );
}
