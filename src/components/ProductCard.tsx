'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Eye } from 'lucide-react';
import { useState } from 'react';
import { Product } from '@/lib/supabase';
import { useCartStore } from '@/store/cart';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const { addItem } = useCartStore();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
    });
  };

  const discount = product.compare_price
    ? Math.round((1 - product.price / product.compare_price) * 100)
    : 0;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-xl bg-card-black border border-subtle-edge">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={`object-cover transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          {/* Overlay */}
          <div
            className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Badges */}
          {discount > 0 && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-urban-orange text-white text-xs font-bold rounded">
              -{discount}%
            </div>
          )}
          {!product.in_stock && (
            <div className="absolute top-3 right-3 px-2 py-1 bg-muted-gray text-white text-xs font-bold rounded">
              SOLD OUT
            </div>
          )}

          {/* Quick Actions */}
          <div
            className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <button
              onClick={handleQuickAdd}
              disabled={!product.in_stock}
              className="p-3 bg-urban-orange text-white rounded-full hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed animate-bounce-subtle"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                window.location.href = `/product/${product.slug}`;
              }}
              className="p-3 bg-white text-carbon rounded-full hover:bg-neon-mint transition-colors"
            >
              <Eye className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-urban-orange font-mono uppercase tracking-wider mb-1">
                {product.category}
              </p>
              <h3 className="font-semibold text-white group-hover:text-urban-orange transition-colors line-clamp-1">
                {product.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className="font-mono text-lg font-bold text-white">
              ₱{product.price.toLocaleString()}
            </span>
            {product.compare_price && (
              <span className="font-mono text-sm text-muted-gray line-through">
                ₱{product.compare_price.toLocaleString()}
              </span>
            )}
          </div>

          {/* Size Selector (on hover) */}
          <div
            className={`mt-3 flex gap-1 transition-all duration-300 ${
              isHovered ? 'opacity-100 max-h-10' : 'opacity-0 max-h-0 overflow-hidden'
            }`}
          >
            {product.sizes.slice(0, 4).map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedSize(size);
                }}
                className={`px-2 py-1 text-xs font-mono rounded transition-colors ${
                  selectedSize === size
                    ? 'bg-urban-orange text-white'
                    : 'bg-subtle-edge text-muted-gray hover:bg-charcoal'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
