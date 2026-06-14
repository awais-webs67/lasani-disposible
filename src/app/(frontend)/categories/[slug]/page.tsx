export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryBySlug } from "@/app/actions/categories";
import { getProductsByCategorySlug } from "@/app/actions/products";
import { getSiteSettings } from "@/app/actions/settings";
import ProductCard from "@/components/products/ProductCard";
import EmptyState from "@/components/ui/EmptyState";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: category.name,
    description: category.description || `Browse our ${category.name} collection.`,
  };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const currentPage = parseInt(sp.page || "1");

  const [category, settings] = await Promise.all([
    getCategoryBySlug(slug),
    getSiteSettings(),
  ]);

  if (!category) notFound();

  const { items: products, total, totalPages } = await getProductsByCategorySlug(
    slug,
    currentPage,
    12
  );

  return (
    <div className="pt-24 pb-20">
      <div className="container-site">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-8">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-charcoal transition-colors">Products</Link>
          <span>/</span>
          <span className="text-charcoal font-medium">{category.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center overflow-hidden shrink-0">
            {category.image?.url ? (
              <img
                src={category.image.url}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl">{category.icon || "📦"}</span>
            )}
          </div>
          <div>
            <h1 className="heading-display text-3xl sm:text-4xl text-charcoal">{category.name}</h1>
            {category.description && (
              <p className="text-stone-500 mt-1">{category.description}</p>
            )}
            <p className="text-stone-400 text-sm mt-1">
              {total} product{total !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>

        {/* Products */}
        {products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id as string} product={product} settings={settings} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                {currentPage > 1 && (
                  <Link
                    href={`/categories/${slug}?page=${currentPage - 1}`}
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
                    href={`/categories/${slug}?page=${currentPage + 1}`}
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
            title="No products yet"
            description="Products in this category will appear here soon."
          />
        )}
      </div>
    </div>
  );
}
