'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import { categories, getProducts, Product } from '@/lib/supabase';
import { SlidersHorizontal, X } from 'lucide-react';

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'all'
  );
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const category = searchParams.get('category') || undefined;
        const data = await getProducts(category);
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
      setLoading(false);
    };
    fetchProducts();
  }, [searchParams]);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  return (
    <>
      <Navbar />
      <CartDrawer />

      {/* Hero Banner */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-charcoal to-deep-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-5xl md:text-7xl tracking-wide">
              {selectedCategory === 'all'
                ? 'ALL PRODUCTS'
                : categories.find((c) => c.slug === selectedCategory)?.name.toUpperCase() || 'SHOP'}
            </h1>
            <p className="text-muted-gray mt-4 max-w-xl mx-auto">
              {products.length} products found
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12 bg-deep-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-8 border-b border-subtle-edge">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-urban-orange text-white'
                    : 'bg-card-black border border-subtle-edge hover:border-urban-orange'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-urban-orange text-white'
                      : 'bg-card-black border border-subtle-edge hover:border-urban-orange'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-card-black border border-subtle-edge rounded-lg hover:border-urban-orange transition-colors lg:hidden"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-card-black border border-subtle-edge rounded-lg text-white focus:outline-none focus:border-urban-orange"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="rounded-xl overflow-hidden">
                  <div className="aspect-square skeleton rounded-xl" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 w-20 skeleton rounded" />
                    <div className="h-5 w-32 skeleton rounded" />
                    <div className="h-6 w-16 skeleton rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : sortedProducts.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="font-display text-3xl mb-4">NO PRODUCTS FOUND</h3>
              <p className="text-muted-gray mb-6">
                Try adjusting your filters or check back later.
              </p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="px-6 py-3 bg-urban-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sortedProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-deep-black flex items-center justify-center">
        <div className="animate-pulse text-urban-orange font-display text-2xl">
          LOADING...
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
