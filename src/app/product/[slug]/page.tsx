'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { getProductBySlug, getProducts, Product } from '@/lib/supabase';
import { useCartStore } from '@/store/cart';
import { Minus, Plus, Check, Truck, RotateCcw, Shield } from 'lucide-react';
import Link from 'next/link';

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const productData = await getProductBySlug(slug);
      setProduct(productData);
      if (productData) {
        setSelectedSize(productData.sizes[0]);
        const related = await getProducts(productData.category);
        setRelatedProducts(related.filter((p) => p.id !== productData.id).slice(0, 4));
      }
      setLoading(false);
    };
    fetchData();
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-deep-black flex items-center justify-center">
        <div className="animate-pulse text-urban-orange font-display text-2xl">
          LOADING...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <div className="min-h-screen bg-deep-black flex items-center justify-center pt-32">
          <div className="text-center">
            <h1 className="font-display text-4xl mb-4">PRODUCT NOT FOUND</h1>
            <Link
              href="/shop"
              className="px-6 py-3 bg-urban-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
            >
              Back to Shop
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const discount = product.compare_price
    ? Math.round((1 - product.price / product.compare_price) * 100)
    : 0;

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="min-h-screen bg-deep-black pt-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-gray mb-8">
            <Link href="/" className="hover:text-urban-orange transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-urban-orange transition-colors">
              Shop
            </Link>
            <span>/</span>
            <span className="text-white">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-card-black border border-subtle-edge">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
                {discount > 0 && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-urban-orange text-white text-sm font-bold rounded">
                    -{discount}% OFF
                  </div>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index
                          ? 'border-urban-orange'
                          : 'border-subtle-edge hover:border-muted-gray'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} - ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <p className="text-urban-orange font-mono text-sm tracking-wider mb-2">
                  {product.category.toUpperCase()}
                </p>
                <h1 className="font-display text-4xl md:text-5xl tracking-wide">
                  {product.name}
                </h1>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="font-mono text-3xl font-bold text-white">
                  ₱{product.price.toLocaleString()}
                </span>
                {product.compare_price && (
                  <span className="font-mono text-xl text-muted-gray line-through">
                    ₱{product.compare_price.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-muted-gray leading-relaxed">{product.description}</p>

              {/* Size Selector */}
              <div>
                <label className="block text-sm font-medium mb-3">
                  SELECT SIZE
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg font-mono text-sm transition-colors ${
                        selectedSize === size
                          ? 'bg-urban-orange text-white'
                          : 'bg-card-black border border-subtle-edge hover:border-urban-orange'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div>
                <label className="block text-sm font-medium mb-3">QUANTITY</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-card-black border border-subtle-edge rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-subtle-edge transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-mono">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-subtle-edge transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={!product.in_stock}
                className={`w-full py-4 rounded-lg font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 ${
                  addedToCart
                    ? 'bg-neon-mint text-carbon'
                    : product.in_stock
                    ? 'bg-urban-orange text-white hover:bg-orange-600 animate-pulse-glow'
                    : 'bg-muted-gray text-charcoal cursor-not-allowed'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    ADDED TO CART
                  </>
                ) : product.in_stock ? (
                  'ADD TO CART'
                ) : (
                  'OUT OF STOCK'
                )}
              </button>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-subtle-edge">
                <div className="text-center">
                  <Truck className="w-6 h-6 mx-auto mb-2 text-urban-orange" />
                  <p className="text-xs text-muted-gray">Free Shipping</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 mx-auto mb-2 text-urban-orange" />
                  <p className="text-xs text-muted-gray">Easy Returns</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-urban-orange" />
                  <p className="text-xs text-muted-gray">Quality Assured</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20 pt-12 border-t border-subtle-edge">
              <h2 className="font-display text-3xl mb-8">YOU MAY ALSO LIKE</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Newsletter />
      <Footer />
    </>
  );
}
