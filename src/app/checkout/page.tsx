'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/cart';
import { Minus, Plus, X, ArrowLeft, CreditCard } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function CheckoutPage() {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const subtotal = getTotalPrice();
  const shipping = subtotal > 500 ? 0 : 80;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-deep-black pt-32">
          <div className="max-w-md mx-auto px-4 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-card-black rounded-full flex items-center justify-center">
              <CreditCard className="w-12 h-12 text-muted-gray" />
            </div>
            <h1 className="font-display text-3xl mb-4">YOUR CART IS EMPTY</h1>
            <p className="text-muted-gray mb-8">
              Add some items to your cart before checking out.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-urban-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              START SHOPPING
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-deep-black pt-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
            CHECKOUT
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Order Summary */}
            <div className="lg:col-span-2 space-y-6">
              {/* Cart Items */}
              <div className="bg-card-black rounded-2xl border border-subtle-edge overflow-hidden">
                <div className="p-6 border-b border-subtle-edge">
                  <h2 className="font-display text-2xl">ORDER SUMMARY</h2>
                </div>
                <div className="divide-y divide-subtle-edge">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="p-6 flex gap-4">
                      <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{item.name}</h3>
                        <p className="text-sm text-muted-gray">Size: {item.size}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 bg-charcoal rounded-lg">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.size, item.quantity - 1)
                              }
                              className="p-2 hover:bg-subtle-edge rounded-lg transition-colors"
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
                              className="p-2 hover:bg-subtle-edge rounded-lg transition-colors"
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
                        className="p-2 text-muted-gray hover:text-urban-orange transition-colors self-start"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Info */}
              <div className="bg-card-black rounded-2xl border border-subtle-edge p-6">
                <h2 className="font-display text-2xl mb-6">SHIPPING INFORMATION</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted-gray mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-charcoal border border-subtle-edge rounded-lg focus:outline-none focus:border-urban-orange transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-gray mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-charcoal border border-subtle-edge rounded-lg focus:outline-none focus:border-urban-orange transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-muted-gray mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-charcoal border border-subtle-edge rounded-lg focus:outline-none focus:border-urban-orange transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-muted-gray mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-charcoal border border-subtle-edge rounded-lg focus:outline-none focus:border-urban-orange transition-colors"
                      placeholder="123 Street Name, City"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-gray mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-charcoal border border-subtle-edge rounded-lg focus:outline-none focus:border-urban-orange transition-colors"
                      placeholder="Manila"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-gray mb-2">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-charcoal border border-subtle-edge rounded-lg focus:outline-none focus:border-urban-orange transition-colors"
                      placeholder="1000"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Total */}
            <div>
              <div className="bg-card-black rounded-2xl border border-subtle-edge p-6 sticky top-28">
                <h2 className="font-display text-2xl mb-6">ORDER TOTAL</h2>

                <div className="space-y-4 pb-6 border-b border-subtle-edge">
                  <div className="flex justify-between">
                    <span className="text-muted-gray">Subtotal</span>
                    <span className="font-mono">₱{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-gray">Shipping</span>
                    <span className="font-mono">
                      {shipping === 0 ? 'FREE' : `₱${shipping}`}
                    </span>
                  </div>
                  {subtotal < 500 && (
                    <p className="text-xs text-neon-mint">
                      Add ₱{(500 - subtotal).toLocaleString()} more for free shipping!
                    </p>
                  )}
                </div>

                <div className="flex justify-between py-6">
                  <span className="font-display text-xl">TOTAL</span>
                  <span className="font-display text-2xl text-urban-orange">
                    ₱{total.toLocaleString()}
                  </span>
                </div>

                <button className="w-full py-4 bg-urban-orange text-white font-semibold tracking-wide rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 animate-pulse-glow">
                  <CreditCard className="w-5 h-5" />
                  PLACE ORDER
                </button>

                <p className="text-xs text-muted-gray text-center mt-4">
                  By placing your order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
