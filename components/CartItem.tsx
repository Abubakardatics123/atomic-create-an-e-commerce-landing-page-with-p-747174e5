"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { increment, decrement, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      {/* Image */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-orange-500 font-semibold uppercase tracking-wide mb-0.5">
          {item.category}
        </p>
        <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-1 line-clamp-2">
          {item.name}
        </h3>
        <p className="text-sm font-bold text-gray-900 mb-3">
          ${item.price.toFixed(2)}
        </p>

        {/* Quantity controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
            <button
              onClick={() => decrement(item.id)}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-semibold text-gray-900">
              {item.quantity}
            </span>
            <button
              onClick={() => increment(item.id)}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors"
            aria-label="Remove item"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        </div>
      </div>

      {/* Line total */}
      <div className="text-right flex-shrink-0">
        <p className="text-base font-bold text-gray-900">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        {item.quantity > 1 && (
          <p className="text-xs text-gray-400 mt-0.5">
            {item.quantity} × ${item.price.toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
}
