"use client";

import Link from "next/link";
import { ShoppingCart, ArrowLeft, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";

export default function CartPage() {
  const { items, totalItems, totalPrice, clear } = useCart();

  const shipping = totalPrice >= 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Shopping Cart
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {totalItems === 0
                ? "Your cart is empty"
                : totalItems + " item" + (totalItems !== 1 ? "s" : "") + " in your cart"}
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-orange-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 py-24 px-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-50 rounded-full mb-6">
              <ShoppingCart className="w-10 h-10 text-orange-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Looks like you have not added anything yet. Explore our collection and find something you love!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-full transition-colors shadow-lg shadow-orange-200"
            >
              Start Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-6">
                <div className="flex items-center justify-between py-4 border-b border-gray-100">
                  <h2 className="font-bold text-gray-900">
                    Items ({totalItems})
                  </h2>
                  <button
                    onClick={clear}
                    className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-600 transition-colors font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All
                  </button>
                </div>
                <div>
                  {items.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Promo code */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mt-4">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Promo Code
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                  />
                  <button className="bg-gray-900 hover:bg-orange-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <h2 className="font-bold text-gray-900 mb-5">Order Summary</h2>

                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-medium text-gray-900">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-green-600 font-semibold" : "font-medium text-gray-900"}>
                      {shipping === 0 ? "FREE" : "$" + shipping.toFixed(2)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-orange-500">
                      Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
                    </p>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (8%)</span>
                    <span className="font-medium text-gray-900">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
                    <span>Total</span>
                    <span>${orderTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-orange-200 flex items-center justify-center gap-2 mb-3">
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
                  Secure 256-bit SSL checkout
                </div>

                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs text-gray-400 text-center mb-3">We accept</p>
                  <div className="flex justify-center gap-2">
                    {["VISA", "MC", "AMEX", "PayPal"].map((p) => (
                      <span
                        key={p}
                        className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
