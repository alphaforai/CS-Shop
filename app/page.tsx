import Link from "next/link";
import { products, categories, getProductsByCategory } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

type Props = { searchParams: Promise<{ category?: string }> };

export default async function HomePage({ searchParams }: Props) {
  const { category } = await searchParams;
  const list = category ? getProductsByCategory(category) : products;
  const activeCat = category ?? "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Hero - 金碧辉煌主视觉 */}
      <section className="mb-10 overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-950/50 via-neutral-900 to-amber-950/30 px-6 py-8 text-center shadow-[0_0_40px_rgba(212,175,55,0.12)] sm:mb-12 sm:rounded-3xl sm:p-10">
        <h1 className="mb-2 text-2xl font-bold tracking-tight text-amber-50 sm:text-4xl sm:tracking-tighter drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]">
          CS商城
        </h1>
        <p className="mx-auto max-w-xl text-sm text-amber-200/80 sm:text-base">
          支持 Bitcoin、Ethereum、Solana, USDT, USDC, Dogecoin等支付。
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
          {["₿ Bitcoin", "Ξ Ethereum", "◎ Solana", "₮ USDT", "◎ USDC", "Ð Dogecoin"].map((c) => (
            <span
              key={c}
              className="rounded-full border border-amber-500/40 bg-amber-500/20 px-3 py-1.5 text-xs text-amber-300 sm:px-4 sm:py-2 sm:text-sm shadow-[0_0_12px_rgba(251,191,36,0.15)]"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* 分类 - 金边按钮 */}
      <nav className="mb-8 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
        <div className="flex min-w-0 gap-2 sm:flex-wrap">
          <Link
            href="/"
            className={`shrink-0 rounded-xl border px-4 py-2.5 text-sm font-medium transition active:scale-[0.98] sm:rounded-lg ${
              !activeCat
                ? "border-amber-500/50 bg-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                : "border-amber-500/25 bg-neutral-800/80 text-amber-200/80 hover:border-amber-500/40 hover:bg-amber-500/10"
            }`}
          >
            全部
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={activeCat === cat.id ? "/" : `/?category=${cat.id}`}
              className={`shrink-0 rounded-xl border px-4 py-2.5 text-sm font-medium transition active:scale-[0.98] sm:rounded-lg ${
                activeCat === cat.id
                  ? "border-amber-500/50 bg-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                  : "border-amber-500/25 bg-neutral-800/80 text-amber-200/80 hover:border-amber-500/40 hover:bg-amber-500/10"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* 商品列表 */}
      <section>
        <h2 className="mb-5 text-lg font-semibold text-amber-50 sm:mb-6 sm:text-xl">
          {activeCat ? categories.find((c) => c.id === activeCat)?.name ?? "商品" : "热门商品"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
