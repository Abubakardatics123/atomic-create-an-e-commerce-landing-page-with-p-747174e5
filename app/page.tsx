"use client";

import { useState, useMemo } from "react";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import { products } from "@/lib/data";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Promo strip */}
      <div className="bg-orange-500 text-white text-sm font-semibold text-center py-3 px-4">
        🚚 Free shipping on orders over $50 &nbsp;·&nbsp; 🔄 30-day free returns &nbsp;·&nbsp; 🔒 Secure checkout
      </div>

      {/* Products section */}
      <section id="products" className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-10">
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">
              Our Collection
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Trending Products
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Hand-picked favorites across every category — from cutting-edge tech to everyday essentials.
            </p>
          </div>

          {/* Category filter */}
          <div className="mb-10">
            <CategoryFilter
              active={activeCategory}
              onChange={setActiveCategory}
              counts={categoryCounts}
            />
          </div>

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              No products found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Load more (decorative) */}
          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 border-2 border-gray-200 hover:border-orange-500 text-gray-600 hover:text-orange-500 font-semibold px-8 py-3 rounded-full transition-all duration-200">
              Load More Products
            </button>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-white py-14 px-4 border-y border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { emoji: "🚚", title: "Free Shipping", desc: "On orders over $50" },
            { emoji: "🔄", title: "Easy Returns", desc: "30-day hassle-free" },
            { emoji: "🔒", title: "Secure Payment", desc: "256-bit SSL encryption" },
            { emoji: "🎧", title: "24/7 Support", desc: "Always here to help" },
          ].map(({ emoji, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <span className="text-3xl">{emoji}</span>
              <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
              <p className="text-xs text-gray-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </main>
  );
}
