"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

export function ProductCard({ product }: { product: Product }) {
  const [denomination, setDenomination] = useState(
    product.defaultDenomination ?? product.denominations[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product, denomination, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-amber-500/30 bg-neutral-900/80 shadow-lg transition hover:border-amber-400/50 hover:shadow-amber-500/10 gold-glow sm:rounded-xl">
      <Link
        href={`/product/${product.slug}`}
        className="flex items-center gap-4 p-4 sm:gap-3 sm:p-5"
        aria-label={`查看 ${product.name}`}
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-950/30 text-3xl shadow-inner sm:h-12 sm:w-12 sm:text-2xl">
          {product.image}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold text-amber-50 sm:text-base">{product.name}</h2>
          <p className="mt-0.5 line-clamp-2 text-xs text-amber-200/70 sm:text-sm">{product.description}</p>
        </div>
      </Link>
      <div className="mt-auto space-y-3 border-t border-amber-500/20 p-4 sm:p-5">
        <div>
          <label className="mb-1 block text-xs text-amber-200/60">面额 (USD)</label>
          <select
            value={denomination}
            onChange={(e) => setDenomination(Number(e.target.value))}
            className="touch-target w-full min-h-[44px] rounded-xl border border-amber-500/30 bg-neutral-800 px-3 py-2.5 text-amber-50 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/40 sm:rounded-lg sm:py-2"
          >
            {product.denominations.map((d) => (
              <option key={d} value={d} className="bg-neutral-800 text-amber-50">
                ${d}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs text-amber-200/60">数量</label>
          <input
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
            className="touch-target w-16 min-h-[44px] rounded-xl border border-amber-500/30 bg-neutral-800 px-3 py-2 text-center text-amber-50 focus:border-amber-400 focus:outline-none sm:rounded-lg"
          />
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="touch-target w-full min-h-[48px] rounded-xl bg-gradient-to-b from-amber-500 to-amber-600 py-3 font-medium text-neutral-950 shadow-[0_0_15px_rgba(251,191,36,0.3)] transition hover:from-amber-400 hover:to-amber-500 hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] active:scale-[0.98] disabled:opacity-70 sm:rounded-lg sm:py-2.5"
        >
          {added ? "已加入购物车 ✓" : "加入购物车"}
        </button>
      </div>
    </article>
  );
}
