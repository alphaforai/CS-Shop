"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalUsd, itemCount } = useCart();

  if (itemCount === 0) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
        <p className="mb-6 text-amber-200/80">购物车是空的</p>
        <Link
          href="/"
          className="touch-target inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-b from-amber-500 to-amber-600 px-8 py-3 font-medium text-neutral-950 shadow-[0_0_20px_rgba(251,191,36,0.3)] transition hover:from-amber-400 hover:to-amber-500 hover:shadow-[0_0_25px_rgba(251,191,36,0.4)] active:scale-[0.98]"
        >
          去选购商品
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="mb-6 text-xl font-bold text-amber-50 sm:mb-8 sm:text-2xl">购物车</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={`${item.product.id}-${item.denomination}`}
            className="flex flex-col gap-4 rounded-2xl border border-amber-500/30 bg-neutral-900/80 p-4 shadow-lg gold-glow sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-950/30 text-2xl sm:h-14 sm:w-14">
                {item.product.image}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-amber-50">{item.product.name}</p>
                <p className="text-sm text-amber-200/70">
                  ${item.denomination} × {item.quantity} = ${item.denomination * item.quantity}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2 sm:justify-end">
              <div className="flex items-center gap-0 rounded-xl border border-amber-500/25 bg-neutral-800/80 p-1 sm:rounded-lg">
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(item.product.id, item.denomination, item.quantity - 1)
                  }
                  className="touch-target flex h-10 w-10 items-center justify-center rounded-lg text-amber-300 transition hover:bg-amber-500/20 active:scale-95 sm:h-9 sm:w-9"
                  aria-label="减少数量"
                >
                  −
                </button>
                <span className="w-10 text-center text-amber-50 sm:w-8 sm:text-sm">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(item.product.id, item.denomination, item.quantity + 1)
                  }
                  className="touch-target flex h-10 w-10 items-center justify-center rounded-lg text-amber-300 transition hover:bg-amber-500/20 active:scale-95 sm:h-9 sm:w-9"
                  aria-label="增加数量"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.product.id, item.denomination)}
                className="touch-target min-h-[44px] rounded-xl px-4 text-sm text-amber-300/80 transition hover:bg-amber-500/10 hover:text-amber-300 active:scale-98 sm:rounded-lg sm:ml-2"
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-amber-500/30 bg-neutral-900/80 p-4 shadow-lg gold-glow sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:p-6">
        <Link
          href="/"
          className="touch-target min-h-[44px] text-center text-amber-400 hover:text-amber-300 hover:underline sm:text-left"
        >
          ← 继续购物
        </Link>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <span className="text-center text-lg font-bold text-amber-50 sm:text-left">
            合计: ${totalUsd.toFixed(2)}
          </span>
          <Link
            href="/checkout"
            className="touch-target flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-b from-amber-500 to-amber-600 px-6 py-3 font-medium text-neutral-950 shadow-[0_0_20px_rgba(251,191,36,0.3)] transition hover:from-amber-400 hover:to-amber-500 hover:shadow-[0_0_25px_rgba(251,191,36,0.4)] active:scale-[0.98] sm:rounded-lg sm:py-2.5"
          >
            去结账（加密货币支付）
          </Link>
        </div>
      </div>
    </div>
  );
}
