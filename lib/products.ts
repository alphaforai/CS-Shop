import type { Product } from "./types";

export const categories = [
  { id: "marketplace", name: "电商平台", slug: "marketplace" },
  { id: "gaming", name: "游戏", slug: "gaming" },
  { id: "food", name: "餐饮外卖", slug: "food" },
  { id: "travel", name: "旅行", slug: "travel" },
  { id: "retail", name: "零售", slug: "retail" },
  { id: "entertainment", name: "娱乐", slug: "entertainment" },
] as const;

export const products: Product[] = [
  {
    id: "amazon",
    name: "Amazon 礼品卡",
    slug: "amazon",
    description: "全球最大的电商平台，支持海量商品",
    category: "marketplace",
    image: "🛒",
    denominations: [25, 50, 100, 200, 500],
    defaultDenomination: 50,
  },
  {
    id: "steam",
    name: "Steam 钱包",
    slug: "steam",
    description: "购买游戏、DLC 与软件",
    category: "gaming",
    image: "🎮",
    denominations: [20, 50, 100, 200],
    defaultDenomination: 50,
  },
  {
    id: "google-play",
    name: "Google Play 礼品卡",
    slug: "google-play",
    description: "应用、游戏、电影与图书",
    category: "gaming",
    image: "📱",
    denominations: [10, 25, 50, 100],
    defaultDenomination: 25,
  },
  {
    id: "doordash",
    name: "DoorDash 礼品卡",
    slug: "doordash",
    description: "外卖与生鲜配送",
    category: "food",
    image: "🍔",
    denominations: [25, 50, 100],
    defaultDenomination: 50,
  },
  {
    id: "airbnb",
    name: "Airbnb 礼品卡",
    slug: "airbnb",
    description: "预订民宿与体验",
    category: "travel",
    image: "🏠",
    denominations: [50, 100, 250, 500],
    defaultDenomination: 100,
  },
  {
    id: "uber",
    name: "Uber 礼品卡",
    slug: "uber",
    description: "出行与外卖",
    category: "travel",
    image: "🚗",
    denominations: [25, 50, 100],
    defaultDenomination: 50,
  },
  {
    id: "netflix",
    name: "Netflix 礼品卡",
    slug: "netflix",
    description: "流媒体观影",
    category: "entertainment",
    image: "🎬",
    denominations: [30, 60, 120],
    defaultDenomination: 60,
  },
  {
    id: "spotify",
    name: "Spotify 礼品卡",
    slug: "spotify",
    description: "音乐与播客",
    category: "entertainment",
    image: "🎵",
    denominations: [15, 30, 99],
    defaultDenomination: 30,
  },
  {
    id: "apple",
    name: "Apple 礼品卡",
    slug: "apple",
    description: "App Store、iCloud、音乐等",
    category: "retail",
    image: "🍎",
    denominations: [25, 50, 100, 200],
    defaultDenomination: 50,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (!category) return products;
  return products.filter((p) => p.category === category);
}
