"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function Header() {
  const { itemCount, totalUsd } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/30 bg-neutral-950/98 backdrop-blur-md gold-glow">
      <div className="mx-auto flex h-14 min-h-[3.5rem] max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 text-lg font-bold text-amber-400 sm:gap-2 sm:text-xl"
          aria-label="首页"
        >
          <span className="text-2xl drop-shadow-[0_0_8px_rgba(251,191,36,0.5)] sm:text-3xl" aria-hidden>₿</span>
          <span className="hidden xs:inline sm:inline bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
            Crypto Shop
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className="touch-target hidden rounded-lg px-3 py-2 text-sm text-amber-100/90 transition hover:bg-amber-500/10 hover:text-amber-300 sm:inline-block"
          >
            商品
          </Link>
          <Link
            href="/cart"
            className="touch-target flex min-h-[44px] items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-amber-400 transition hover:bg-amber-500/20 hover:border-amber-400/50 active:scale-[0.98] sm:gap-2 sm:px-4"
            aria-label={`购物车${itemCount > 0 ? `，${itemCount} 件商品` : ""}`}
          >
            <span className="text-sm font-medium sm:text-base">购物车</span>
            {itemCount > 0 && (
              <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-amber-500 px-1.5 text-xs font-bold text-neutral-950 shadow-[0_0_10px_rgba(251,191,36,0.5)]">
                {itemCount}
              </span>
            )}
          </Link>
          {itemCount > 0 && (
            <span className="hidden text-sm text-amber-200/80 sm:inline">${totalUsd.toFixed(0)}</span>
          )}
        </nav>
      </div>
    </header>
  );
}
