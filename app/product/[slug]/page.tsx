import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> | { slug: string } };

export default async function ProductPage({ params }: Props) {
  const resolved = await Promise.resolve(params);
  const product = getProductBySlug(resolved.slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <Link
        href="/"
        className="mb-6 inline-block text-sm text-amber-200/80 transition hover:text-amber-400"
      >
        ← 返回商品列表
      </Link>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-950/30 text-5xl shadow-inner sm:h-24 sm:w-24 sm:text-6xl">
          {product.image}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-bold text-amber-50 sm:text-2xl">{product.name}</h1>
          <p className="mt-2 text-amber-200/80 sm:text-base">{product.description}</p>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-amber-500/30 bg-neutral-900/80 shadow-xl gold-glow sm:rounded-xl">
        <ProductCard product={product} />
      </div>
    </div>
  );
}
