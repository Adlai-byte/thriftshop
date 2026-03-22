'use client';

import Link from 'next/link';
import { categories } from '@/lib/supabase';
import { Shirt, Crown, Gem, Watch, Footprints, Package } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Shirt: <Shirt className="w-6 h-6" />,
  Cap: <Crown className="w-6 h-6" />,
  Watch: <Watch className="w-6 h-6" />,
  Gem: <Gem className="w-6 h-6" />,
  Shorts: <Footprints className="w-6 h-6" />,
  Hoodie: <Package className="w-6 h-6" />,
};

interface CategoryGridProps {
  limit?: number;
}

export default function CategoryGrid({ limit }: CategoryGridProps) {
  const displayCategories = limit ? categories.slice(0, limit) : categories;

  return (
    <section className="py-20 bg-deep-black">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-5xl md:text-6xl tracking-wide">
            SHOP BY <span className="text-urban-orange">CATEGORY</span>
          </h2>
          <p className="text-muted-gray mt-4 max-w-xl mx-auto">
            Find exactly what you&apos;re looking for. Curated collections for every style.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {displayCategories.map((cat, index) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-card-black border border-subtle-edge p-6 text-center transition-all duration-300 hover:border-urban-orange hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-urban-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-14 h-14 mx-auto mb-4 bg-charcoal rounded-full flex items-center justify-center text-urban-orange group-hover:bg-urban-orange group-hover:text-white transition-colors">
                  {iconMap[cat.icon] || <Gem className="w-6 h-6" />}
                </div>
                <h3 className="font-semibold text-white group-hover:text-urban-orange transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-muted-gray mt-1">
                  Explore collection
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
