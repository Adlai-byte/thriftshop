'use client';

import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-carbon via-deep-black to-charcoal">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="100"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 100 0 L 0 0 0 100"
                  fill="none"
                  stroke="#FF3D00"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-urban-orange/30 rotate-45 animate-float" />
      <div
        className="absolute bottom-1/4 right-10 w-32 h-32 border border-neon-mint/20 rotate-12 animate-float"
        style={{ animationDelay: '1s' }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-4 h-4 bg-urban-orange animate-pulse"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-card-black/80 backdrop-blur border border-subtle-edge rounded-full mb-8 animate-fade-in">
          <Zap className="w-4 h-4 text-urban-orange" />
          <span className="text-sm font-mono text-muted-gray">
            NEW ARRIVALS EVERY WEEK
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[140px] tracking-tight leading-none mb-6 animate-fade-up">
          <span className="block">URBAN</span>
          <span className="block text-urban-orange">STYLE</span>
          <span className="block text-3xl sm:text-4xl md:text-5xl mt-2">
            REIMAGINED
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="max-w-xl mx-auto text-lg sm:text-xl text-muted-gray mb-10 animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          Premium thrift finds for those who dare to stand out. Shirts, caps,
          shorts, and more — curated for the culture.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: '0.4s' }}
        >
          <Link
            href="/shop"
            className="group relative px-8 py-4 bg-urban-orange text-white font-semibold tracking-wide overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              SHOP NOW
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-urban-orange to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link
            href="/shop?featured=true"
            className="px-8 py-4 border-2 border-white text-white font-semibold tracking-wide hover:bg-white hover:text-carbon transition-all duration-300"
          >
            VIEW COLLECTIONS
          </Link>
        </div>

        {/* Stats */}
        <div
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-up"
          style={{ animationDelay: '0.6s' }}
        >
          <div>
            <div className="font-display text-4xl sm:text-5xl text-urban-orange">
              500+
            </div>
            <div className="text-sm text-muted-gray mt-1">PRODUCTS</div>
          </div>
          <div>
            <div className="font-display text-4xl sm:text-5xl text-urban-orange">
              50+
            </div>
            <div className="text-sm text-muted-gray mt-1">BRANDS</div>
          </div>
          <div>
            <div className="font-display text-4xl sm:text-5xl text-urban-orange">
              1K+
            </div>
            <div className="text-sm text-muted-gray mt-1">HAPPY CUSTOMERS</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-gray tracking-widest">SCROLL</span>
        <div className="w-6 h-10 border-2 border-muted-gray rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-urban-orange rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
