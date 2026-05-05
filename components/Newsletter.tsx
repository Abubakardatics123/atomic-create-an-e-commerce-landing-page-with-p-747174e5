"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-gray-900 text-white py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-500/20 rounded-2xl mb-6">
          <Mail className="w-7 h-7 text-orange-400" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
          Get Exclusive Deals First
        </h2>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          Join 50,000+ shoppers and be the first to know about flash sales, new arrivals, and members-only discounts.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 bg-green-500/20 border border-green-500/30 text-green-400 px-6 py-4 rounded-2xl">
            <Check className="w-5 h-5" />
            <span className="font-semibold">You&apos;re in! Check your inbox for a welcome gift.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-500 px-5 py-3.5 rounded-full focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition-all"
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-full transition-colors whitespace-nowrap shadow-lg shadow-orange-500/30"
            >
              Subscribe Free
            </button>
          </form>
        )}

        <p className="text-xs text-gray-600 mt-4">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
