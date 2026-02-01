"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { supportedCrypto, usdToCrypto } from "@/lib/crypto";
import type { CryptoCurrency } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalUsd, clearCart } = useCart();
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoCurrency>("BTC");
  const [step, setStep] = useState<"choose" | "pay" | "done">("choose");

  if (items.length === 0 && step !== "done") {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col justify-center px-4 py-16 text-center">
        <p className="mb-6 text-amber-200/80">订单摘要：</p>
        <p className="mb-6 text-amber-200/80">请向下面生成的地址转入对应金额的加密货币：</p>
        <Link href="/" className="text-amber-400 hover:text-amber-300 hover:underline">
          返回首页
        </Link>
      </div>
    );
  }

  const cryptoAmount = usdToCrypto(totalUsd, selectedCrypto);
  const opt = supportedCrypto.find((c) => c.symbol === selectedCrypto);

  const handleConfirmPayment = () => {
    setStep("pay");
    setTimeout(() => setStep("done"), 3000);
    clearCart();
  };

  if (step === "done") {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col justify-center px-4 py-16 text-center">
        <div className="mb-6 text-6xl text-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)] sm:text-7xl">✓</div>
        <h1 className="mb-2 text-2xl font-bold text-amber-50 sm:text-3xl">支付成功</h1>
        <p className="mb-8 text-amber-200/80">
          感谢使用加密货币支付。商品码号将发送至您填写的邮箱。
        </p>
        <Link
          href="/"
          className="touch-target mx-auto inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-b from-amber-500 to-amber-600 px-8 py-3 font-medium text-neutral-950 shadow-[0_0_20px_rgba(251,191,36,0.3)] transition hover:from-amber-400 hover:to-amber-500 active:scale-[0.98]"
          onClick={() => router.push("/")}
        >
          继续购物
        </Link>
      </div>
    );
  }

  if (step === "pay") {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center sm:px-6">
        <div className="mb-4 text-4xl animate-pulse text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)] sm:text-5xl">⏳</div>
        <h2 className="text-xl font-semibold text-amber-50 sm:text-2xl">等待支付确认...</h2>
        <p className="mt-3 text-amber-200/80">
          请向下方地址发送{" "}
          <strong className="text-amber-400">
            {cryptoAmount} {selectedCrypto}
          </strong>
        </p>
        <p className="mt-4 break-all rounded-xl border border-amber-500/30 bg-neutral-800/80 p-4 font-mono text-xs text-amber-200/90 sm:rounded-lg sm:text-sm">
          演示地址: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="mb-6 text-xl font-bold text-amber-50 sm:mb-8 sm:text-2xl">加密货币结账</h1>

      <div className="mb-6 rounded-2xl border border-amber-500/30 bg-neutral-900/80 p-4 shadow-lg gold-glow sm:mb-8 sm:rounded-xl sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-amber-50">订单摘要</h2>
        <ul className="space-y-2 text-amber-200/80">
          {items.map((item) => (
            <li
              key={`${item.product.id}-${item.denomination}`}
              className="flex flex-wrap justify-between gap-2 text-sm sm:text-base"
            >
              <span className="min-w-0 truncate">
                {item.product.name} ${item.denomination} × {item.quantity}
              </span>
              <span className="shrink-0 text-amber-300">${(item.denomination * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-amber-500/20 pt-4 text-lg font-bold text-amber-50">
          <span>合计 (USD)</span>
          <span>${totalUsd.toFixed(2)}</span>
        </div>
      </div>

      <div className="mb-8 rounded-2xl border border-amber-500/30 bg-neutral-900/80 p-4 shadow-lg gold-glow sm:rounded-xl sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-amber-50">选择支付币种</h2>
        <p className="mb-4 text-sm text-amber-200/70">
          使用比特币、以太坊、USDT 等加密货币支付，无需银行卡。
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {supportedCrypto.map((c) => (
            <button
              key={c.symbol}
              type="button"
              onClick={() => setSelectedCrypto(c.symbol)}
              className={`touch-target flex min-h-[52px] items-center gap-2 rounded-xl border px-4 py-3 text-left transition active:scale-[0.98] sm:min-h-0 sm:rounded-lg ${
                selectedCrypto === c.symbol
                  ? "border-amber-500 bg-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                  : "border-amber-500/25 bg-neutral-800/80 text-amber-200/80 hover:border-amber-500/40 hover:bg-amber-500/10"
              }`}
            >
              <span className="text-xl sm:text-base">{c.icon}</span>
              <div className="min-w-0">
                <span className="font-medium">{c.symbol}</span>
                <span className="block truncate text-xs opacity-80">{c.name}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-amber-500/25 bg-amber-950/30 p-4 sm:rounded-lg">
          <p className="text-sm text-amber-200/60">应付金额</p>
          <p className="mt-1 text-xl font-bold text-amber-400 sm:text-2xl drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
            {cryptoAmount} {selectedCrypto}
          </p>
          <p className="mt-1 text-xs text-amber-200/60">≈ ${totalUsd.toFixed(2)} USD</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <Link
          href="/cart"
          className="touch-target min-h-[44px] text-center text-amber-400 hover:text-amber-300 hover:underline sm:text-left"
        >
          ← 返回购物车
        </Link>
        <button
          type="button"
          onClick={handleConfirmPayment}
          className="touch-target order-first min-h-[48px] w-full rounded-xl bg-gradient-to-b from-amber-500 to-amber-600 px-6 py-3 font-medium text-neutral-950 shadow-[0_0_20px_rgba(251,191,36,0.3)] transition hover:from-amber-400 hover:to-amber-500 active:scale-[0.98] sm:order-none sm:w-auto sm:rounded-lg"
        >
          确认并前往支付 ({opt?.icon} {selectedCrypto})
        </button>
      </div>
    </div>
  );
}
