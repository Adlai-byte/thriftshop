import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import FeaturedProducts from '@/components/FeaturedProducts';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { getFeaturedProducts } from '@/lib/supabase';

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <main className="min-h-screen">
      <Navbar />
      <CartDrawer />
      <Hero />
      <CategoryGrid />
      <FeaturedProducts products={products} />
      <Newsletter />
      <Footer />
    </main>
  );
}
