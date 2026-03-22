'use client';

import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } =
    useCartStore();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-deep-black border-l border-subtle-edge transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-subtle-edge">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-urban-orange" />
              <h2 className="font-display text-2xl tracking-wide">YOUR CART</h2>
              <span className="px-2 py-0.5 bg-urban-orange text-white text-xs font-bold rounded-full">
                {items.length}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 hover:bg-subtle-edge rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-24 h-24 bg-card-black rounded-full flex items-center justify-center mb-6">
                  <ShoppingBag className="w-12 h-12 text-muted-gray" />
                </div>
                <h3 className="font-display text-2xl mb-2">YOUR CART IS EMPTY</h3>
                <p className="text-muted-gray mb-6">
                  Looks like you haven&apos;t added anything yet.
                </p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="px-6 py-3 bg-urban-orange text-white font-semibold tracking-wide hover:bg-orange-600 transition-colors"
                >
                  START SHOPPING
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-4 p-4 bg-card-black rounded-xl border border-subtle-edge"
                  >
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{item.name}</h4>
                      <p className="text-sm text-muted-gray">Size: {item.size}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.quantity - 1)
                            }
                            className="p-1 bg-subtle-edge hover:bg-charcoal rounded transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.quantity + 1)
                            }
                            className="p-1 bg-subtle-edge hover:bg-charcoal rounded transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="font-mono font-bold text-urban-orange">
                          ₱{(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      className="p-1 text-muted-gray hover:text-urban-orange transition-colors self-start"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-subtle-edge bg-card-black">
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-gray">Subtotal</span>
                <span className="font-display text-2xl">
                  ₱{getTotalPrice().toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-muted-gray mb-4">
                Shipping calculated at checkout
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="block w-full py-4 bg-urban-orange text-white font-semibold text-center tracking-wide hover:bg-orange-600 transition-colors animate-pulse-glow"
              >
                CHECKOUT NOW
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
