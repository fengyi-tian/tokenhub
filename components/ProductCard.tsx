"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { formatUSD, formatCompact, discountPct, unitPriceLabel } from "@/lib/utils";

const BADGE_STYLES: Record<NonNullable<Product["badge"]>, string> = {
  热门: "bg-gradient-to-r from-orange-500 to-pink-500",
  限量: "bg-gradient-to-r from-rose-500 to-red-500",
  新品: "bg-gradient-to-r from-emerald-500 to-teal-500",
  超值: "bg-gradient-to-r from-violet-500 to-fuchsia-500",
};

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [added, setAdded] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 12 });
  };

  const handleAdd = () => {
    add(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const pct = discountPct(product);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.4) }}
      className="card-3d group relative"
      style={{ perspective: 1000 }}
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="relative h-full overflow-hidden rounded-3xl border border-white/60 bg-white/80 p-6 shadow-card backdrop-blur-xl"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        {/* 顶部渐变光带 */}
        <div
          className={`pointer-events-none absolute inset-x-0 -top-1 h-24 bg-gradient-to-br ${product.gradient} opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40`}
        />

        {/* Badge + 库存 */}
        <div className="relative flex items-start justify-between">
          <div
            className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${product.gradient} text-3xl shadow-lg`}
            style={{ transform: "translateZ(40px)" }}
          >
            {product.icon}
          </div>
          <div className="flex flex-col items-end gap-1.5">
            {product.badge && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm ${BADGE_STYLES[product.badge]}`}
              >
                {product.badge}
              </span>
            )}
            {pct > 0 && (
              <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                -{pct}%
              </span>
            )}
          </div>
        </div>

        {/* 名称 */}
        <h3 className="relative mt-4 text-lg font-bold leading-snug text-slate-900">
          {product.name}
        </h3>
        <p className="relative mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm text-slate-500">
          {product.description}
        </p>

        {/* 额度信息 */}
        <div className="relative mt-4 flex items-end justify-between rounded-2xl bg-slate-50/80 px-4 py-3">
          <div>
            <div className="text-2xl font-extrabold text-slate-900">
              {formatCompact(product.credits)}
              <span className="ml-1 text-xs font-medium text-slate-500">
                {product.unit}
              </span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {unitPriceLabel(product)}
            </div>
          </div>
          <span className="rounded-lg bg-white/80 px-2 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
            {product.provider}
          </span>
        </div>

        {/* 价格 + 加购 */}
        <div className="relative mt-4 flex items-end justify-between">
          <div>
            {pct > 0 && (
              <div className="text-xs font-medium text-slate-400 line-through">
                {formatUSD(product.price)}
              </div>
            )}
            <div className="text-2xl font-extrabold text-gradient">
              {formatUSD(product.salePrice)}
            </div>
          </div>
          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.92 }}
            className={`btn-gradient relative overflow-hidden rounded-xl px-4 py-2.5 text-sm font-bold shadow-md ${
              added ? "!bg-emerald-500" : ""
            }`}
          >
            {added ? "✓ 已加入" : "加入购物车"}
          </motion.button>
        </div>

        {/* 库存提示 */}
        {product.stock < 200 && (
          <div className="relative mt-3 text-[11px] font-medium text-rose-500">
            ⚡ 仅剩 {product.stock} 份
          </div>
        )}
      </div>
    </motion.div>
  );
}
