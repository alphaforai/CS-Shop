export type ProductCategory =
  | "marketplace"
  | "gaming"
  | "food"
  | "travel"
  | "retail"
  | "entertainment";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: ProductCategory;
  image: string;
  /** 面额选项：美元 */
  denominations: number[];
  /** 当前选中的面额 */
  defaultDenomination?: number;
}

export interface CartItem {
  product: Product;
  denomination: number;
  quantity: number;
}

export type CryptoCurrency = "BTC" | "ETH" | "USDT" | "USDC" | "DOGE";

export interface CryptoOption {
  symbol: CryptoCurrency;
  name: string;
  icon: string;
}
