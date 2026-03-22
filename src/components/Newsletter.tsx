'use client';

import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-carbon via-charcoal to-carbon relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-urban-orange/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-mint/5 rounded-full blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide">
            JOIN THE <span className="text-urban-orange">MOVEMENT</span>
          </h2>
          <p className="text-muted-gray mt-4 text-lg">
            Get exclusive drops, early access to new arrivals, and special discounts.
            No spam, just streetwear culture.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-5 py-4 bg-card-black border border-subtle-edge rounded-lg text-white placeholder:text-muted-gray focus:outline-none focus:border-urban-orange transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-urban-orange text-white font-semibold tracking-wide rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitted ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  SUBSCRIBED!
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  SUBSCRIBE
                </>
              )}
            </button>
          </form>

          <p className="text-xs text-muted-gray mt-4">
            By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
