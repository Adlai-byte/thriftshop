# THRIFTSHOP - Urban Streetwear E-Commerce

A high-converting thrift shop website built with Next.js, Tailwind CSS, Supabase, and Zustand.

## Features

- Urban streetwear design inspired by premium streetwear brands
- Product catalog with category filtering and sorting
- Shopping cart with persistent storage
- Responsive design for all devices
- Dark theme with neon accents
- Smooth animations and transitions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3.4
- **Database**: Supabase (PostgreSQL)
- **State Management**: Zustand
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- (Optional) Supabase account for database

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment file:
   ```bash
   cp .env.local.example .env.local
   ```

4. (Optional) Add your Supabase credentials to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note**: The app works without Supabase - it uses sample product data by default.

## Supabase Setup (Optional)

If you want to use Supabase for product management:

1. Create a new Supabase project at [supabase.com](https://supabase.com)

2. Create a table called `products` with this schema:

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL NOT NULL,
  compare_price DECIMAL,
  category TEXT NOT NULL,
  tags TEXT[],
  sizes TEXT[],
  images TEXT[],
  in_stock BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);
```

3. Enable Row Level Security (RLS) and add a public read policy:
```sql
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public reads" ON products
  FOR SELECT USING (true);
```

4. Add your Supabase URL and anon key to `.env.local`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── shop/
│   │   └── page.tsx        # Shop page with products
│   ├── product/
│   │   └── [slug]/
│   │       └── page.tsx    # Product detail page
│   └── checkout/
│       └── page.tsx        # Checkout page
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── ProductCard.tsx     # Product card component
│   ├── CartDrawer.tsx      # Shopping cart drawer
│   ├── CategoryGrid.tsx    # Category navigation
│   ├── FeaturedProducts.tsx # Featured products section
│   ├── Newsletter.tsx      # Newsletter signup
│   └── Footer.tsx          # Footer
├── lib/
│   └── supabase.ts         # Supabase client & data fetching
└── store/
    └── cart.ts             # Zustand cart store
```

## Deployment to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

## Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```js
colors: {
  carbon: '#0D0D0D',
  charcoal: '#1A1A1A',
  'urban-orange': '#FF3D00',
  'neon-mint': '#00FF94',
  // ...
}
```

### Products

To add your own products:

1. Edit the `getSampleProducts()` function in `src/lib/supabase.ts`, OR
2. Add products directly to your Supabase database

## License

MIT License - feel free to use this for your own thrift shop!
