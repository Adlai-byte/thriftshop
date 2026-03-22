'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { categories } from '@/lib/supabase';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { toggleCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-deep-black/95 backdrop-blur-md py-3 shadow-lg shadow-black/20'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-urban-orange flex items-center justify-center">
                <span className="font-display text-2xl text-white">T</span>
              </div>
              <span className="font-display text-2xl tracking-wider hidden sm:block">
                THRIFTSHOP
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-medium tracking-wide hover:text-urban-orange transition-colors"
              >
                HOME
              </Link>
              <div className="relative group">
                <button className="text-sm font-medium tracking-wide hover:text-urban-orange transition-colors flex items-center gap-1">
                  SHOP
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-card-black border border-subtle-edge rounded-lg p-4 min-w-[200px] shadow-xl">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/shop?category=${cat.slug}`}
                        className="block py-2 px-3 text-sm hover:bg-subtle-edge hover:text-urban-orange rounded transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                href="/shop?featured=true"
                className="text-sm font-medium tracking-wide hover:text-urban-orange transition-colors"
              >
                FEATURED
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 hover:bg-subtle-edge rounded-full transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={toggleCart}
                className="p-2 hover:bg-subtle-edge rounded-full transition-colors relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-urban-orange text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce-subtle">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-subtle-edge rounded-full transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-deep-black lg:hidden transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-24 px-6">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-4 px-4 text-lg font-medium tracking-wide hover:bg-subtle-edge rounded-lg"
            >
              HOME
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-4 px-4 text-lg font-medium tracking-wide hover:bg-subtle-edge rounded-lg"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Search Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="max-w-2xl mx-auto mt-32 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-card-black border border-subtle-edge rounded-xl overflow-hidden">
              <div className="flex items-center gap-4 p-4">
                <Search className="w-6 h-6 text-muted-gray" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="flex-1 bg-transparent text-lg outline-none placeholder:text-muted-gray"
                  autoFocus
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="text-muted-gray hover:text-white"
                >
                  ESC
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
