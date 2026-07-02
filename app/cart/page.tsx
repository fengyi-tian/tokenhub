"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { formatUSD, formatCompact } from "@/lib/utils";

export default function CartPage() {
  const { items, remove, setQty, subtotal, count, clear } = useCart();
  const empty = items.length === 0;

  if (empty) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-7xl"
        >
          🛒
        </motion.div>
        <h1 className="mt-6 text-3xl font-extrabold">购物车空空如也</h1>
        <p className="mt-3 text-slate-600">
          还没有挑选任何套餐，去看看精选 token 套餐吧！
        </p>
        <Link
          href="/products"
          className="btn-gradient mt-8 inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold"
        >
          去选购 <span>→</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-end justify-between"
      >
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            购物 <span className="text-gradient">车</span>
          </h1>
          <p className="mt-2 text-slate-600">
            共 {count} 件商品，{items.length} 个套餐
          </p>
        </div>
        <button
          onClick={clear}
          className="rounded-full px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-rose-500"
        >
          🗑 清空
        </button>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        {/* 商品列表 */}
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {items.map(({ product, quantity }) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-4 rounded-2xl glass p-4"
              >
                {/* 图标 */}
                <div
                  className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${product.gradient} text-3xl shadow-lg`}
                >
                  {product.icon}
                </div>

                {/* 信息 */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-bold text-slate-900">{product.name}</h3>
                    <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                      {product.provider}
                    </span>
                  </div>
                  <div className="mt-0.5 text-sm text-slate-500">
                    {formatCompact(product.credits)} {product.unit}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="font-bold text-gradient">
                      {formatUSD(product.salePrice)}
                    </span>
                    {product.salePrice < product.price && (
                      <span className="text-xs text-slate-400 line-through">
                        {formatUSD(product.price)}
                      </span>
                    )}
                  </div>
                </div>

                {/* 数量控制 */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-full glass p-1">
                    <button
                      onClick={() => setQty(product.id, quantity - 1)}
                      className="grid h-8 w-8 place-items-center rounded-full text-lg font-bold text-slate-600 transition-colors hover:bg-purple-100 hover:text-purple-600"
                      aria-label="减少"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{quantity}</span>
                    <button
                      onClick={() => setQty(product.id, quantity + 1)}
                      className="grid h-8 w-8 place-items-center rounded-full text-lg font-bold text-slate-600 transition-colors hover:bg-purple-100 hover:text-purple-600"
                      aria-label="增加"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(product.id)}
                    className="grid h-9 w-9 place-items-center rounded-full text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-500"
                    aria-label="删除"
                  >
                    ✕
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-700"
          >
            ← 继续选购
          </Link>
        </div>

        {/* 小计 */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-3xl glass p-6 shadow-card">
            <h2 className="text-lg font-bold">订单摘要</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>商品小计</span>
                <span>{formatUSD(subtotal.original)}</span>
              </div>
              {subtotal.saved > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>折扣节省</span>
                  <span>−{formatUSD(subtotal.saved)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>模拟运费</span>
                <span className="text-emerald-600">免费</span>
              </div>
              <div className="border-t border-slate-200 pt-3">
                <div className="flex items-end justify-between">
                  <span className="font-semibold text-slate-900">合计</span>
                  <span className="text-3xl font-extrabold text-gradient">
                    {formatUSD(subtotal.sale)}
                  </span>
                </div>
              </div>
            </div>

            {subtotal.saved > 0 && (
              <div className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700">
                🎉 你节省了 {formatUSD(subtotal.saved)}！
              </div>
            )}

            <Link
              href="/checkout"
              className="btn-gradient mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-bold"
            >
              去结算 <span>→</span>
            </Link>
            <p className="mt-3 text-center text-xs text-slate-400">
              🔒 模拟支付，不会产生真实费用
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
