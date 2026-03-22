'use client';

import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-carbon border-t border-subtle-edge">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-urban-orange flex items-center justify-center">
                <span className="font-display text-3xl text-white">T</span>
              </div>
              <span className="font-display text-3xl tracking-wider">THRIFTSHOP</span>
            </div>
            <p className="text-muted-gray mb-6">
              Premium thrift finds for the urban culture. We curate the best
              streetwear so you can express your unique style.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-card-black border border-subtle-edge rounded-full flex items-center justify-center hover:bg-urban-orange hover:border-urban-orange transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card-black border border-subtle-edge rounded-full flex items-center justify-center hover:bg-urban-orange hover:border-urban-orange transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card-black border border-subtle-edge rounded-full flex items-center justify-center hover:bg-urban-orange hover:border-urban-orange transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl tracking-wide mb-6">QUICK LINKS</h4>
            <ul className="space-y-3">
              {['Shop All', 'New Arrivals', 'Featured', 'Sale'].map((link) => (
                <li key={link}>
                  <Link
                    href="/shop"
                    className="text-muted-gray hover:text-urban-orange transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-display text-xl tracking-wide mb-6">HELP</h4>
            <ul className="space-y-3">
              {['FAQ', 'Shipping', 'Returns', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-gray hover:text-urban-orange transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl tracking-wide mb-6">CONTACT</h4>
            <ul className="space-y-3 text-muted-gray">
              <li>
                <span className="text-white">Email:</span> hello@thriftshop.com
              </li>
              <li>
                <span className="text-white">Phone:</span> +63 912 345 6789
              </li>
              <li>
                <span className="text-white">Location:</span> Metro Manila, Philippines
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-subtle-edge flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-gray">
            © 2026 THRIFTSHOP. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-gray">
            <a href="#" className="hover:text-urban-orange transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-urban-orange transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
