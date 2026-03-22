import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase: SupabaseClient | null = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_price: number | null;
  category: string;
  tags: string[];
  sizes: string[];
  images: string[];
  in_stock: boolean;
  featured: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  order: number;
}

export const categories: Category[] = [
  { id: '1', name: 'Shirts', slug: 'shirts', icon: 'Shirt', order: 1 },
  { id: '2', name: 'Caps', slug: 'caps', icon: 'Cap', order: 2 },
  { id: '3', name: 'Shorts', slug: 'shorts', icon: 'Shorts', order: 3 },
  { id: '4', name: 'Accessories', slug: 'accessories', icon: 'Watch', order: 4 },
  { id: '5', name: 'Hoodies', slug: 'hoodies', icon: 'Hoodie', order: 5 },
];

export async function getProducts(category?: string): Promise<Product[]> {
  if (supabase) {
    let query = supabase.from('products').select('*').order('created_at', { ascending: false });
    if (category && category !== 'all') {
      query = query.eq('category', category);
    }
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }
  return getSampleProducts(category);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(8);
    if (error) throw error;
    return data || [];
  }
  return getSampleProducts().filter(p => p.featured).slice(0, 4);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single();
    if (error) return null;
    return data;
  }
  return getSampleProducts().find(p => p.slug === slug) || null;
}

function getSampleProducts(category?: string): Product[] {
  const products: Product[] = [
    {
      id: '1',
      name: 'Urban Grid Tee',
      slug: 'urban-grid-tee',
      description: 'Bold geometric pattern meets street-ready comfort. Premium cotton blend with distressed urban aesthetic.',
      price: 450,
      compare_price: 650,
      category: 'shirts',
      tags: ['urban', 'graphic', 'streetwear'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800'],
      in_stock: true,
      featured: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Street Logo Cap',
      slug: 'street-logo-cap',
      description: 'Classic snapback with embossed urban logo. Adjustable fit for any head size.',
      price: 350,
      compare_price: null,
      category: 'caps',
      tags: ['cap', 'snapback', 'accessories'],
      sizes: ['One Size'],
      images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800'],
      in_stock: true,
      featured: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Concrete Jungle Shorts',
      slug: 'concrete-jungle-shorts',
      description: 'Cargo shorts built for the urban explorer. Multiple pockets, durable fabric.',
      price: 550,
      compare_price: 750,
      category: 'shorts',
      tags: ['cargo', 'utility', 'urban'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800'],
      in_stock: true,
      featured: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'Neon Vibe Hoodie',
      slug: 'neon-vibe-hoodie',
      description: 'Statement hoodie with reflective urban graphics. Heavyweight fleece for cold nights.',
      price: 850,
      compare_price: 1200,
      category: 'hoodies',
      tags: ['hoodie', 'fleece', 'urban'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'],
      in_stock: true,
      featured: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '5',
      name: 'Retro Wave Tee',
      slug: 'retro-wave-tee',
      description: '90s inspired graphic tee with retro wave pattern. Soft-washed finish.',
      price: 380,
      compare_price: null,
      category: 'shirts',
      tags: ['retro', 'graphic', '90s'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '6',
      name: 'Street Beanie',
      slug: 'street-beanie',
      description: 'Essential knit beanie for everyday street style. Soft acrylic blend.',
      price: 280,
      compare_price: null,
      category: 'caps',
      tags: ['beanie', 'winter', 'accessories'],
      sizes: ['One Size'],
      images: ['https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '7',
      name: 'Distressed Denim Shorts',
      slug: 'distressed-denim-shorts',
      description: 'Vintage-wash denim shorts with lived-in distressing. Perfect for summer.',
      price: 480,
      compare_price: 600,
      category: 'shorts',
      tags: ['denim', 'vintage', 'summer'],
      sizes: ['S', 'M', 'L'],
      images: ['https://images.unsplash.com/photo-1582418702059-97ebafb35d1e?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '8',
      name: 'Urban Statement Tee',
      slug: 'urban-statement-tee',
      description: 'Minimalist tee with bold statement print. Premium cotton, relaxed fit.',
      price: 420,
      compare_price: null,
      category: 'shirts',
      tags: ['minimal', 'statement', 'basic'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '9',
      name: 'Bucket Hat',
      slug: 'bucket-hat',
      description: 'Street-style bucket hat with embroidered logo. UV-protective fabric.',
      price: 320,
      compare_price: null,
      category: 'caps',
      tags: ['bucket', 'summer', 'sun'],
      sizes: ['One Size'],
      images: ['https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '10',
      name: 'Graffiti Bomber',
      slug: 'graffiti-bomber',
      description: 'Lightweight bomber jacket with graffiti-inspired all-over print.',
      price: 1100,
      compare_price: 1500,
      category: 'hoodies',
      tags: ['bomber', 'jacket', 'graffiti'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '11',
      name: 'Essential Chain',
      slug: 'essential-chain',
      description: 'Gold-plated Cuban link chain. 18 inch length with lobster clasp.',
      price: 550,
      compare_price: null,
      category: 'accessories',
      tags: ['jewelry', 'chain', 'gold'],
      sizes: ['One Size'],
      images: ['https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '12',
      name: 'Utility Vest',
      slug: 'utility-vest',
      description: 'Multi-pocket utility vest for the urban explorer. Adjustable side tabs.',
      price: 680,
      compare_price: 850,
      category: 'shirts',
      tags: ['vest', 'utility', 'cargo'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800'],
      in_stock: true,
      featured: false,
      created_at: new Date().toISOString(),
    },
  ];

  if (category && category !== 'all') {
    return products.filter(p => p.category === category);
  }
  return products;
}
