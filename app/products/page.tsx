"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/lib/mock-data";
import { Provider } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

const PROVIDERS: (Provider | "全部")[] = [
  "全部",
  "OpenAI",
  "Anthropic",
  "Google",
  "Midjourney",
  "Stability",
];

type SortKey = "popular" | "price-asc" | "price-desc" | "credits-desc";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "popular", label: "综合推荐" },
  { key: "price-asc", label: "价格 ↑" },
  { key: "price-desc", label: "价格 ↓" },
  { key: "credits-desc", label: "额度 ↓" },
];

const PROVIDER_EMOJI: Record<string, string> = {
  全部: "🌟",
  OpenAI: "🤖",
  Anthropic: "🧠",
  Google: "✨",
  Midjourney: "🎨",
  Stability: "🖼️",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-32 text-center text-slate-400">
          加载中…
        </div>
      }
    >
      <ProductsInner />
    </Suspense>
  );
}

function ProductsInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialProvider = (searchParams.get("provider") as Provider | "全部") || "全部";

  const [provider, setProvider] = useState<string>(initialProvider);
  const [sort, setSort] = useState<SortKey>("popular");

  // 同步 URL query
  useEffect(() => {
    const p = searchParams.get("provider");
    if (p && p !== provider) setProvider(p);
  }, [searchParams, provider]);

  const selectProvider = (p: string) => {
    setProvider(p);
    const params = new URLSearchParams(searchParams.toString());
    if (p === "全部") params.delete("provider");
    else params.set("provider", p);
    router.replace(`/products${params.toString() ? `?${params}` : ""}`);
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) => provider === "全部" || p.provider === provider
    );
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.salePrice - b.salePrice);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.salePrice - a.salePrice);
        break;
      case "credits-desc":
        list = [...list].sort((a, b) => b.credits - a.credits);
        break;
      default:
        // 综合推荐：有 badge 的优先，然后按折扣力度
        list = [...list].sort((a, b) => {
          const ba = a.badge ? 1 : 0;
          const bb = b.badge ? 1 : 0;
          if (ba !== bb) return bb - ba;
          return (
            b.price - b.salePrice - (a.price - a.salePrice)
          );
        });
    }
    return list;
  }, [provider, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          全部 <span className="text-gradient">套餐</span>
        </h1>
        <p className="mt-3 text-slate-600">
          共 {PRODUCTS.length} 个套餐，覆盖 5 大 AI 模型供应商
        </p>
      </motion.div>

      {/* 筛选 + 排序 */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* 供应商筛选 */}
        <div className="flex flex-wrap gap-2">
          {PROVIDERS.map((p) => {
            const active = provider === p;
            return (
              <button
                key={p}
                onClick={() => selectProvider(p)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "btn-gradient shadow-glow"
                    : "glass text-slate-600 hover:text-purple-600"
                }`}
              >
                <span>{PROVIDER_EMOJI[p]}</span>
                {p}
              </button>
            );
          })}
        </div>

        {/* 排序 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">排序：</span>
          <div className="flex gap-1 rounded-full glass p-1">
            {SORTS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSort(s.key)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  sort === s.key ? "text-white" : "text-slate-600 hover:text-purple-600"
                }`}
              >
                {sort === s.key && (
                  <motion.span
                    layoutId="sort-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 商品网格 */}
      <motion.div
        layout
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <div className="text-6xl">🔍</div>
          <p className="mt-4 text-slate-500">没有找到匹配的套餐</p>
        </div>
      )}
    </div>
  );
}
