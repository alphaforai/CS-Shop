import type { CryptoOption } from "./types";

/** 支持的加密货币（展示用，汇率可接真实 API） */
export const supportedCrypto: CryptoOption[] = [
  { symbol: "BTC", name: "Bitcoin", icon: "₿" },
  { symbol: "ETH", name: "Ethereum", icon: "Ξ" },
  { symbol: "USDT", name: "Tether", icon: "₮" },
  { symbol: "USDC", name: "USD Coin", icon: "◎" },
  { symbol: "DOGE", name: "Dogecoin", icon: "Ð" },
];

/** 模拟汇率 USD -> Crypto（实际应调用交易所或支付网关 API） */
export function usdToCrypto(usd: number, symbol: string): string {
  const rates: Record<string, number> = {
    BTC: 0.000025,
    ETH: 0.0004,
    USDT: 1,
    USDC: 1,
    DOGE: 5,
  };
  const rate = rates[symbol] ?? 1;
  const amount = usd * rate;
  if (amount >= 1) return amount.toFixed(4);
  if (amount >= 0.0001) return amount.toFixed(6);
  return amount.toFixed(8);
}
