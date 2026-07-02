"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Order } from "@/lib/types";
import { formatUSD, formatCompact } from "@/lib/utils";

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-32 text-center text-slate-400">
          加载中…
        </div>
      }
    >
      <SuccessInner />
    </Suspense>
  );
}

function SuccessInner() {
  const params = useSearchParams();
  const orderId = params.get("id");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      setError("缺少订单号");
      setLoading(false);
      return;
    }
    fetch(`/api/orders/${orderId}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "订单不存在");
        setOrder(data.order);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-32 text-center text-slate-400">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-purple-200 border-t-purple-500" />
        <p className="mt-4">加载订单…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="text-6xl">😕</div>
        <h1 className="mt-6 text-2xl font-extrabold">订单未找到</h1>
        <p className="mt-2 text-slate-600">{error || "该订单可能不存在或已失效"}</p>
        <Link
          href="/products"
          className="btn-gradient mt-8 inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold"
        >
          返回选购 <span>→</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      {/* 成功动画 */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-5xl shadow-glow"
      >
        ✓
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-center"
      >
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          支付 <span className="text-gradient">成功</span>！
        </h1>
        <p className="mt-3 text-slate-600">
          🎉 你的 AI 额度已到账，可立即使用
        </p>
      </motion.div>

      {/* 订单详情卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 overflow-hidden rounded-3xl glass p-6 shadow-card"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">订单号</div>
            <div className="font-mono text-lg font-bold text-slate-900">
              {order.id}
            </div>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            ● 已支付
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
          <div>
            <div className="text-xs text-slate-400">邮箱</div>
            <div className="font-medium text-slate-700">{order.email}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400">支付方式</div>
            <div className="font-medium text-slate-700">
              {order.paymentMethod === "card" ? "💳 银行卡" : "🅰️ 支付宝"}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400">下单时间</div>
            <div className="font-medium text-slate-700">
              {new Date(order.createdAt).toLocaleString("zh-CN")}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400">状态</div>
            <div className="font-medium text-emerald-600">额度已发放</div>
          </div>
        </div>

        {/* 商品列表 */}
        <div className="mt-4 space-y-2 border-t border-slate-200 pt-4">
          {order.items.map((item) => (
            <div key={item.productId} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                  {item.provider}
                </span>
                <span className="font-medium">{item.name}</span>
                <span className="text-slate-400">× {item.quantity}</span>
              </div>
              <span className="font-bold">
                {formatUSD(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-slate-200 pt-4">
          <span className="font-semibold">实付金额</span>
          <span className="text-2xl font-extrabold text-gradient">
            {formatUSD(order.total)}
          </span>
        </div>
      </motion.div>

      {/* 充值码（模拟） */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-4 rounded-2xl bg-gradient-to-r from-fuchsia-50 to-cyan-50 p-5 text-center"
      >
        <div className="text-xs font-medium text-slate-500">你的额度充值码（模拟）</div>
        <div className="mt-2 font-mono text-xl font-bold tracking-widest text-purple-700">
          TH-{order.id.slice(4)}-{Math.random().toString(36).slice(2, 8).toUpperCase()}
        </div>
        <div className="mt-2 text-xs text-slate-400">
          总计 {formatCompact(order.items.reduce((s, i) => s + i.credits * i.quantity, 0))}{" "}
          {order.items[0]?.unit} 已充值到你的账户
        </div>
      </motion.div>

      {/* 操作 */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="btn-gradient inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold"
        >
          继续选购 <span>→</span>
        </Link>
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 rounded-2xl glass px-7 py-3.5 text-base font-semibold text-slate-700"
        >
          查询我的订单
        </Link>
      </div>
    </div>
  );
}
