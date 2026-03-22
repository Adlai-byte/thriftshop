# THRIFTSHOP - Urban Streetwear E-Commerce

## Concept & Vision

A high-converting thrift shop website that exudes raw urban energy. Think concrete jungle meets underground culture — bold, unapologetic, and street-smart. The vibe is a late-night warehouse sale in the heart of the city: gritty textures, oversized typography, and products that speak to the rebel in everyone.

## Design Language

### Aesthetic Direction
**Reference**: HGHMNDS.ph — underground streetwear meets high fashion editorial. Dark, moody, with punchy accents and a touch of graffiti culture.

### Color Palette
```
Primary:        #0D0D0D (Carbon Black)
Secondary:      #1A1A1A (Charcoal)
Accent:         #FF3D00 (Urban Orange)
Accent Alt:     #00FF94 (Neon Mint)
Background:     #0A0A0A (Deep Black)
Surface:        #141414 (Card Black)
Text Primary:   #FFFFFF (Pure White)
Text Secondary: #A0A0A0 (Muted Gray)
Border:         #2A2A2A (Subtle Edge)
```

### Typography
- **Display**: "Bebas Neue" (bold, condensed urban headers)
- **Body**: "Inter" (clean, readable)
- **Accent**: "Space Mono" (prices, labels, tech elements)
- Fallbacks: system-ui, sans-serif

### Spatial System
- Base unit: 4px
- Section padding: 80px vertical (desktop), 48px (mobile)
- Card gap: 24px
- Container max-width: 1400px

### Motion Philosophy
- **Hover**: Scale 1.02 + shadow lift (200ms ease-out)
- **Page transitions**: Fade-in stagger (300ms, 50ms delay between items)
- **Cart actions**: Bounce effect on add (spring physics feel)
- **Scroll reveals**: Subtle fade-up on intersection
- **Product images**: Zoom on hover (scale 1.1, 400ms)

### Visual Assets
- **Icons**: Lucide React (consistent, clean)
- **Images**: High-contrast product photography on dark backgrounds
- **Decorative**: Subtle noise texture overlay, geometric accent lines

## Layout & Structure

### Page Flow
1. **Hero Section**: Full-viewport impact statement with animated text
2. **Featured Categories**: Horizontal scroll on mobile, grid on desktop
3. **New Arrivals**: 4-column product grid with load-more
4. **Collection Highlights**: Editorial-style section breaks
5. **Newsletter CTA**: Bold, conversion-focused
6. **Footer**: Social links, quick nav, brand statement

### Responsive Strategy
- Mobile-first approach
- Breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)
- Product grid: 1 col → 2 col → 3 col → 4 col
- Navigation: Hamburger menu on mobile, full nav on desktop

## Features & Interactions

### Core Features
1. **Product Catalog**
   - Category filtering (Shirts, Caps, Shorts, Accessories)
   - Sort by: Newest, Price (low-high, high-low)
   - Quick view modal
   - Wishlist functionality

2. **Shopping Cart**
   - Slide-out cart drawer
   - Quantity adjustment
   - Real-time total calculation
   - Checkout button (links to checkout page)

3. **Product Details**
   - Image gallery with thumbnails
   - Size selector
   - Add to cart with feedback
   - Related products

4. **Search**
   - Command palette style (Cmd+K trigger)
   - Real-time filtering

### Interaction Details
- **Add to Cart**: Button pulses orange, cart icon bounces, drawer slides in
- **Quick View**: Modal with blur backdrop, image zoom on hover
- **Category Filter**: Pill-style toggles, smooth transition between states
- **Scroll**: Sticky navbar after 100px scroll with backdrop blur

### Edge Cases
- **Empty Cart**: Illustration + "Your cart is empty" + CTA to shop
- **No Results**: "No items match your search" + suggested categories
- **Loading**: Skeleton cards with subtle shimmer animation

## Component Inventory

### Navbar
- Logo (left), nav links (center), icons (right: search, cart, account)
- States: default, scrolled (compact + blur bg), mobile (hamburger)
- Cart icon shows badge with item count

### Hero Section
- Full-width background (gradient/pattern)
- Large display text with staggered animation
- CTA button with hover glow effect

### ProductCard
- Image container (aspect-square, zoom on hover)
- Title, price, category tag
- Quick add button (appears on hover)
- States: default, hover, loading, out-of-stock (grayed + badge)

### CategoryPill
- Icon + label
- States: default, active (orange bg), hover (border highlight)

### CartDrawer
- Slide-in from right
- Product list with qty controls
- Subtotal + checkout button
- Close on backdrop click

### Button
- Variants: primary (orange), secondary (outline), ghost
- States: default, hover, active, disabled, loading

### Footer
- Multi-column layout
- Social icons with hover color
- Newsletter form inline

## Technical Approach

### Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3.4
- **Database**: Supabase (PostgreSQL)
- **State**: Zustand (cart management)
- **Deployment**: Vercel

### Data Model

```sql
-- Products
products (
  id UUID PRIMARY KEY,
  name TEXT,
  slug TEXT UNIQUE,
  description TEXT,
  price DECIMAL,
  compare_price DECIMAL,
  category TEXT,
  tags TEXT[],
  sizes TEXT[],
  images TEXT[],
  in_stock BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP
)

-- Categories
categories (
  id UUID PRIMARY KEY,
  name TEXT,
  slug TEXT UNIQUE,
  icon TEXT,
  order INT
)

-- Cart Items (local storage + sync)
cart_items (
  product_id UUID,
  quantity INT,
  size TEXT,
  added_at TIMESTAMP
)
```

### API Endpoints
- `GET /api/products` - List all products (with filters)
- `GET /api/products/[slug]` - Single product
- `GET /api/categories` - List categories
- `POST /api/cart` - Sync cart to user (future)

### Performance
- Image optimization via Next.js Image
- Static generation for product pages
- ISR for category pages (revalidate: 60)
